/**
 * Centralised Two-Step Client Auto-Reply Configuration
 * ---------------------------------------------------------------------------
 * Edit Message 1 and Message 2 here. Both the WhatsApp Cloud API webhook
 * and the Email auto-reply function read directly from this file.
 */

export interface AutoReplyConfig {
  /** Delay between sending Message 1 and Message 2 (in milliseconds) */
  delayBetweenMessagesMs: number;
  /** Cooldown window to prevent duplicate auto-replies for the same inquiry */
  dedupeWindowMs: number;
  emailSubjects: {
    acknowledgement: string;
    requirements: string;
  };
  messages: {
    acknowledgement: string;
    requirements: string;
  };
}

export const autoReplyConfig: AutoReplyConfig = {
  delayBetweenMessagesMs: 1500,
  dedupeWindowMs: 10 * 60 * 1000, // 10 minutes
  emailSubjects: {
    acknowledgement: 'Thank you for your inquiry — Tanishq Bhati (Excel & Data Services)',
    requirements: 'Quick questions about your Excel project — Tanishq Bhati',
  },
  messages: {
    acknowledgement:
      "Hi! Thank you for reaching out. I appreciate your interest in my services. Your inquiry has been received, and I'll get back to you shortly.",
    requirements: [
      'To understand your requirements better, could you please share:',
      '1. What type of work do you need?',
      '2. What exactly would you like to get done?',
      '3. Which language are you comfortable communicating in — English, Hindi or Hinglish?',
      '',
      'Feel free to share any specific requirements or details about your project.',
      '',
      'Regards,',
      'Tanishq Bhati',
    ].join('\n'),
  },
};
