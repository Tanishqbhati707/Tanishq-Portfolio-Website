# Two-Step Automatic Client Acknowledgement Setup Guide

Your portfolio now includes the full backend structure for **two-step automatic client replies** on both **WhatsApp** (official Meta WhatsApp Cloud API) and **Email** (Resend API via Netlify Functions), while keeping all API keys and tokens strictly on the server.

---

## 1. Where to Edit the Messages

Both WhatsApp and Email auto-replies read from one centralised file:

- **`src/content/autoReplyConfig.ts`**
  - `messages.acknowledgement` — **Message 1** (sent immediately upon receiving an inquiry)
  - `messages.requirements` — **Message 2** (sent separately after Message 1)
  - `emailSubjects.acknowledgement` & `emailSubjects.requirements` — Email subject lines
  - `delayBetweenMessagesMs` — Pause between Message 1 and Message 2 (default: `1500` ms)
  - `dedupeWindowMs` — Duplicate prevention cooldown window (default: 10 minutes)

After editing `src/content/autoReplyConfig.ts`, commit and push to GitHub so Netlify deploys the updated text.

---

## 2. How Duplicate Prevention Works

- **WhatsApp (`netlify/functions/whatsapp-webhook.ts`):**
  - Ignores delivery/read status callbacks (`statuses`) so only genuine incoming client messages trigger replies.
  - Deduplicates by WhatsApp `message.id` (prevents duplicate replies if Meta retries a webhook).
  - Deduplicates per sender phone number within `dedupeWindowMs` (prevents sending the 2-step intro twice if a client sends two quick messages in a row).
- **Email (`netlify/functions/contact-inquiry.ts`):**
  - Deduplicates by unique per-submission `inquiryId` and by `(email + service + message)` hash within `dedupeWindowMs`.
- *(Optional)* For persistent deduplication across serverless cold starts, add `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in Netlify Environment Variables.

---

## 3. Setup: Email Two-Step Auto-Reply (Resend + Netlify)

Until these variables are added, the contact form safely falls back to opening the visitor's email app (`mailto:`) and **never** pretends emails were sent.

1. Create a free account at **[resend.com](https://resend.com)** and verify your sender domain (or use Resend's onboarding sender for testing to your own email).
2. Generate an API key in Resend.
3. In **Netlify Dashboard → Project configuration → Environment variables**, add:
   - `RESEND_API_KEY` = `re_...` *(Server-only — never prefix with `VITE_`)*
   - `AUTO_REPLY_FROM_EMAIL` = `Tanishq Bhati <noreply@yourdomain.com>`
   - `OWNER_NOTIFICATION_EMAIL` = `tanishqbhati707@gmail.com`
   - `VITE_ENABLE_SERVER_INQUIRY` = `true`
4. Trigger a redeploy in Netlify (**Deploys → Trigger deploy**).

Once enabled, each form submission:
1. Emails you the client's inquiry details (`reply_to` set to the client's email).
2. Immediately sends **Message 1** to the client.
3. Sends **Message 2** separately after `delayBetweenMessagesMs`.

---

## 4. Setup: WhatsApp Two-Step Auto-Reply (Official WhatsApp Cloud API)

Note: Personal WhatsApp numbers (`wa.me/...` click-to-chat) cannot send automatic replies. Automatic replies require the **official WhatsApp Business Platform / Cloud API** from Meta.

1. In **[developers.facebook.com](https://developers.facebook.com)**, create a Meta App and add the **WhatsApp** product.
2. Add your business phone number and copy:
   - **Phone Number ID** (`WHATSAPP_PHONE_NUMBER_ID`)
   - **Permanent System User Access Token** (`WHATSAPP_ACCESS_TOKEN`)
   - **App Secret** (`WHATSAPP_APP_SECRET`, recommended for webhook signature verification)
3. Choose any secret string for your webhook verification token (`WHATSAPP_VERIFY_TOKEN`).
4. Add those 4 variables in **Netlify Dashboard → Project configuration → Environment variables** and redeploy.
5. In **Meta App Dashboard → WhatsApp → Configuration → Webhook**, set:
   - **Callback URL:** `https://portfolio-tanishqbhati.netlify.app/.netlify/functions/whatsapp-webhook`
   - **Verify token:** *(the exact `WHATSAPP_VERIFY_TOKEN` you set in Netlify)*
6. Click **Verify and save**, then subscribe to the **`messages`** webhook field.

Now, whenever a new client messages your WhatsApp Business number, the webhook sends **Message 1** immediately and **Message 2** separately right after.
