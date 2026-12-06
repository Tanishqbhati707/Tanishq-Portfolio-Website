import crypto from 'node:crypto';
import { autoReplyConfig } from '../../src/content/autoReplyConfig';
import { CONTACT_EMAIL } from '../../src/content/siteConfig';
import { claimInquiryOnce, sleep } from './_shared/dedupe';

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
}

interface InquiryBody {
  inquiryId?: string;
  fullName?: string;
  email?: string;
  service?: string;
  message?: string;
}

const RESEND_ENDPOINT = 'https://api.resend.com/emails';

async function sendResendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    subject: string;
    text: string;
    reply_to?: string;
  }
): Promise<void> {
  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Resend API error (${response.status}): ${errorText}`);
  }
}

export async function handler(event: NetlifyEvent) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Method Not Allowed' }),
    };
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.AUTO_REPLY_FROM_EMAIL;
  const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL || CONTACT_EMAIL;

  // Never fake automation if email provider credentials are missing
  if (!resendApiKey || !fromEmail) {
    return {
      statusCode: 503,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        configured: false,
        error: 'Email automation service is not configured on the server yet.',
      }),
    };
  }

  let body: InquiryBody;
  try {
    body = JSON.parse(event.body ?? '{}') as InquiryBody;
  } catch {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }),
    };
  }

  const fullName = (body.fullName ?? '').trim();
  const email = (body.email ?? '').trim().toLowerCase();
  const service = (body.service ?? '').trim();
  const message = (body.message ?? '').trim();
  const inquiryId = (body.inquiryId ?? '').trim();

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !service || message.length < 10) {
    return {
      statusCode: 400,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: 'Please provide valid inquiry details.' }),
    };
  }

  // Prevent duplicate automatic replies for the same inquiry
  const fingerprint = crypto
    .createHash('sha256')
    .update(`${email}|${service}|${message}`)
    .digest('hex');

  if (inquiryId) {
    const claimedId = await claimInquiryOnce(
      `email:id:${inquiryId}`,
      autoReplyConfig.dedupeWindowMs
    );
    if (!claimedId) {
      return {
        statusCode: 409,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ok: false,
          duplicate: true,
          error: 'This inquiry has already been received.',
        }),
      };
    }
  }

  const claimedFingerprint = await claimInquiryOnce(
    `email:fp:${fingerprint}`,
    autoReplyConfig.dedupeWindowMs
  );
  if (!claimedFingerprint) {
    return {
      statusCode: 409,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        duplicate: true,
        error: 'An identical inquiry was recently submitted.',
      }),
    };
  }

  try {
    // 1. Notify portfolio owner with inquiry details
    await sendResendEmail(resendApiKey, {
      from: fromEmail,
      to: [ownerEmail],
      reply_to: email,
      subject: `New Portfolio Inquiry: ${service} — ${fullName}`,
      text: [
        `New inquiry received from your portfolio website:`,
        '',
        `Name: ${fullName}`,
        `Email: ${email}`,
        `Required Service: ${service}`,
        '',
        'Project Description:',
        message,
      ].join('\n'),
    });

    // 2. Send MESSAGE 1 – Appreciation / Acknowledgement immediately
    await sendResendEmail(resendApiKey, {
      from: fromEmail,
      to: [email],
      reply_to: ownerEmail,
      subject: autoReplyConfig.emailSubjects.acknowledgement,
      text: autoReplyConfig.messages.acknowledgement,
    });

    // 3. Send MESSAGE 2 – Project Requirements separately after Message 1
    await sleep(autoReplyConfig.delayBetweenMessagesMs);
    await sendResendEmail(resendApiKey, {
      from: fromEmail,
      to: [email],
      reply_to: ownerEmail,
      subject: autoReplyConfig.emailSubjects.requirements,
      text: autoReplyConfig.messages.requirements,
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: true,
        ownerNotified: true,
        autoReplyStep1Sent: true,
        autoReplyStep2Sent: true,
      }),
    };
  } catch (err) {
    console.error('Failed to process contact inquiry:', err);
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: false,
        error: 'Unable to send inquiry emails right now. Please try WhatsApp or Email Directly.',
      }),
    };
  }
}
