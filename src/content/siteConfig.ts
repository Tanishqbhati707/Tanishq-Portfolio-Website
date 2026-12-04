/**
 * Centralised Site Configuration
 * ---------------------------------------------------------------------------
 * Update your personal details, WhatsApp number, email address, and copy here.
 * All components across the website read from this file.
 */

export const WHATSAPP_NUMBER: string = '919407856536';
export const CONTACT_EMAIL: string = 'tanishqbhati707@gmail.com';

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Tanishq, I saw your Excel & Data Services portfolio and would like to discuss a spreadsheet project.";

export function isWhatsAppConfigured(): boolean {
  return (
    WHATSAPP_NUMBER !== 'YOUR_WHATSAPP_NUMBER' &&
    /^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER.trim())
  );
}

export function isEmailConfigured(): boolean {
  return (
    CONTACT_EMAIL !== 'YOUR_EMAIL_ADDRESS' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTACT_EMAIL.trim())
  );
}

export function getWhatsAppUrl(customMessage?: string): string {
  const cleanNumber = WHATSAPP_NUMBER.replace(/[^\d]/g, '');
  const targetNumber = cleanNumber.length > 0 ? cleanNumber : 'YOUR_WHATSAPP_NUMBER';
  const text = encodeURIComponent(customMessage ?? WHATSAPP_DEFAULT_MESSAGE);
  return `https://wa.me/${targetNumber}?text=${text}`;
}

export function getMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${CONTACT_EMAIL}${query ? `?${query}` : ''}`;
}

export interface SiteConfig {
  ownerName: string;
  brandLogoText: string;
  brandLabel: string;
  hero: {
    badge: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: string[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  projectsSection: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    description: string;
    whatsappButtonLabel: string;
  };
  footer: {
    copyrightYear: string;
    tagline: string;
  };
}

export const siteConfig: SiteConfig = {
  ownerName: 'Tanishq Bhati',
  brandLogoText: 'TANISHQ BHATI',
  brandLabel: 'Excel & Data Services',
  hero: {
    badge: 'Excel & Data Services',
    headline: 'Clean Data. Clear Structure. Better Spreadsheets.',
    description:
      'I provide reliable Excel support to help organise, clean and structure spreadsheet data with accuracy and attention to detail.',
    primaryCta: 'Explore My Projects',
    secondaryCta: 'Discuss Your Project',
  },
  about: {
    eyebrow: 'About Me',
    heading: 'Tanishq Bhati',
    paragraphs: [
      "I'm Tanishq Bhati, a final-year BBA student with a strong interest in Microsoft Excel and data analytics. I enjoy working with spreadsheets, organising information and making raw data easier to understand and work with.",
      'My current focus is on Data Entry, Data Cleaning & Formatting, and Pivot Table Creation. I continuously work on improving my technical skills and developing a strong foundation for a career in data analytics.',
    ],
    highlights: [
      'Final-Year BBA Student',
      'Microsoft Excel',
      'Data Analytics Foundation',
    ],
  },
  servicesSection: {
    eyebrow: 'My Services',
    heading: 'Focused Excel & Data Support',
    description:
      'Core spreadsheet services designed to turn unorganised records into clean, reliable workbooks.',
  },
  projectsSection: {
    eyebrow: 'Portfolio',
    heading: 'Selected Excel Projects',
    description:
      'Inspect the interactive Before / After comparison on any card, or open the detailed breakdown and full OneDrive workbook.',
  },
  contactSection: {
    eyebrow: "Let's Work Together",
    heading: "Let's Work Together",
    description:
      'Share your spreadsheet requirements, raw file format, or timeline. Reach out directly via WhatsApp, email, or the inquiry form.',
    whatsappButtonLabel: "Let's Discuss Your Project",
  },
  footer: {
    copyrightYear: '2026',
    tagline: 'Clean Data. Clear Structure. Better Spreadsheets.',
  },
};
