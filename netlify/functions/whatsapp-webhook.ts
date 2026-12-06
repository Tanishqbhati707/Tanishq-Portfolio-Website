import crypto from 'node:crypto';
import { autoReplyConfig } from '../../src/content/autoReplyConfig';
import { claimInquiryOnce, sleep } from './_shared/dedupe';

interface NetlifyEvent {
  httpMethod: string;
  headers: Record<string, string | undefined>;
  queryStringParameters?: Record<string, string | undefined> | null;
  body: string | null;
}

interface WhatsAppWebhookPayload {
  object?: string;
  entry?: Array<{
    changes?: Array<{
      value?: {
        metadata?: {
          phone_number_id?: string;
        };
        messages?: Array<{
          id?: string;
          from?: string;
          type?: string;
        }>;
      };
    }>;
  }>;
}

const WHATSAPP_API_VERSION = 'v21.0';

function verifyMetaSignature(rawBody: string, signatureHeader: string | undefined, appSecret: string): boolean {
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) {
    return false;
  }
  const expected =
    'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody, 'utf8').digest('hex');
  const sigBuf = Buffer.from(signatureHeader, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

async function sendWhatsAppTextMessage(
  phoneNumberId: string,
  accessToken: string,
  recipientNumber: string,
  body: string
): Promise<void> {
  const endpoint = `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${encodeURIComponent(
    phoneNumberId
  )}/messages`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: recipientNumber,
      type: 'text',
      text: {
        preview_url: false,
        body,
      },
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`WhatsApp Cloud API error (${response.status}): ${errorText}`);
  }
}

export async function handler(event: NetlifyEvent) {
  // 1. Meta Webhook Verification (GET)
  if (event.httpMethod === 'GET') {
    const params = event.queryStringParameters ?? {};
    const mode = params['hub.mode'];
    const token = params['hub.verify_token'];
    const challenge = params['hub.challenge'];
    const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN;

    if (!expectedToken) {
      return {
        statusCode: 503,
        body: 'WHATSAPP_VERIFY_TOKEN is not configured.',
      };
    }

    if (mode === 'subscribe' && token === expectedToken && challenge) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'text/plain' },
        body: challenge,
      };
    }

    return { statusCode: 403, body: 'Webhook verification failed.' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const configuredPhoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const appSecret = process.env.WHATSAPP_APP_SECRET;

  if (!accessToken || !configuredPhoneNumberId) {
    return {
      statusCode: 503,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        configured: false,
        error: 'WHATSAPP_ACCESS_TOKEN or WHATSAPP_PHONE_NUMBER_ID is not configured.',
      }),
    };
  }

  const rawBody = event.body ?? '';
  if (appSecret) {
    const sig = event.headers['x-hub-signature-256'] ?? event.headers['X-Hub-Signature-256'];
    if (!verifyMetaSignature(rawBody, sig, appSecret)) {
      return { statusCode: 401, body: 'Invalid webhook signature.' };
    }
  }

  let payload: WhatsAppWebhookPayload;
  try {
    payload = JSON.parse(rawBody) as WhatsAppWebhookPayload;
  } catch {
    return { statusCode: 400, body: 'Invalid JSON payload.' };
  }

  if (payload.object !== 'whatsapp_business_account') {
    return { statusCode: 200, body: 'Ignored non-WhatsApp event.' };
  }

  let processedCount = 0;
  let skippedDuplicates = 0;

  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const value = change.value;
      const messages = value?.messages ?? [];
      if (messages.length === 0) continue;

      const phoneNumberId = value?.metadata?.phone_number_id ?? configuredPhoneNumberId;

      for (const msg of messages) {
        if (!msg.id || !msg.from) continue;

        // Prevent duplicate replies for the same WhatsApp message ID (webhook retries)
        const claimedMsg = await claimInquiryOnce(`wa:msg:${msg.id}`, 24 * 60 * 60 * 1000);
        if (!claimedMsg) {
          skippedDuplicates += 1;
          continue;
        }

        // Prevent duplicate two-step intros if the same client sends multiple quick messages
        const claimedSender = await claimInquiryOnce(
          `wa:sender:${msg.from}`,
          autoReplyConfig.dedupeWindowMs
        );
        if (!claimedSender) {
          skippedDuplicates += 1;
          continue;
        }

        // Step 1: Send Appreciation / Acknowledgement immediately
        await sendWhatsAppTextMessage(
          phoneNumberId,
          accessToken,
          msg.from,
          autoReplyConfig.messages.acknowledgement
        );

        // Step 2: Send Project Requirements separately after Message 1
        await sleep(autoReplyConfig.delayBetweenMessagesMs);
        await sendWhatsAppTextMessage(
          phoneNumberId,
          accessToken,
          msg.from,
          autoReplyConfig.messages.requirements
        );

        processedCount += 1;
      }
    }
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ok: true,
      processedCount,
      skippedDuplicates,
    }),
  };
}
