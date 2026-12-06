import React, { useState } from 'react';
import {
  siteConfig,
  WHATSAPP_NUMBER,
  CONTACT_EMAIL,
  getWhatsAppUrl,
  getMailtoUrl,
  isWhatsAppConfigured,
  isEmailConfigured,
} from '../content/siteConfig';
import { services } from '../content/services';

interface FormErrors {
  fullName?: string;
  email?: string;
  service?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

export const ContactSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedService, setSelectedService] = useState(
    services[0]?.title ?? 'Data Entry'
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;
  const serverInquiryEnabled = import.meta.env.VITE_ENABLE_SERVER_INQUIRY === 'true';

  const triggerMailtoFallback = () => {
    const subject = `Excel Service Inquiry: ${selectedService} — ${fullName.trim()}`;
    const body = [
      `Name: ${fullName.trim()}`,
      `Email: ${email.trim()}`,
      `Required Service: ${selectedService}`,
      '',
      'Project Description:',
      message.trim(),
    ].join('\n');

    window.location.href = getMailtoUrl(subject, body);

    setSubmitState({
      status: 'success',
      message: isEmailConfigured()
        ? `Your email client has been opened to send this inquiry to ${CONTACT_EMAIL}.`
        : 'Your email client has been opened with your inquiry details. Update CONTACT_EMAIL in src/content/siteConfig.ts to receive emails directly.',
    });
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedService.trim()) {
      nextErrors.service = 'Please select a required service.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please describe your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitState({
        status: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    // Option A: Built-in Netlify two-step email automation (enabled once server credentials are configured)
    if (serverInquiryEnabled) {
      setSubmitState({ status: 'submitting' });
      const inquiryId =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

      try {
        const response = await fetch('/.netlify/functions/contact-inquiry', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            inquiryId,
            fullName: fullName.trim(),
            email: email.trim(),
            service: selectedService,
            message: message.trim(),
          }),
        });

        const data = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          configured?: boolean;
          duplicate?: boolean;
          autoReplyStep1Sent?: boolean;
          autoReplyStep2Sent?: boolean;
          error?: string;
        };

        if (response.status === 503 && data.configured === false) {
          triggerMailtoFallback();
          return;
        }

        if (response.status === 409 && data.duplicate) {
          setSubmitState({
            status: 'error',
            message: data.error ?? 'This inquiry has already been received recently.',
          });
          return;
        }

        if (!response.ok || !data.ok || !data.autoReplyStep1Sent || !data.autoReplyStep2Sent) {
          throw new Error(data.error ?? `Submission failed with status ${response.status}`);
        }

        setSubmitState({
          status: 'success',
          message:
            'Inquiry sent! We have emailed your acknowledgement and follow-up project questions.',
        });
        setFullName('');
        setEmail('');
        setMessage('');
        setErrors({});
      } catch {
        setSubmitState({
          status: 'error',
          message:
            'Could not send your inquiry via the email service right now. Please use WhatsApp or Email Directly on the left.',
        });
      }
      return;
    }

    // Option B: External form endpoint configured via VITE_CONTACT_FORM_ENDPOINT (e.g., Formspree / Web3Forms)
    if (formEndpoint && formEndpoint.trim().length > 0) {
      setSubmitState({ status: 'submitting' });
      try {
        const response = await fetch(formEndpoint.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fullName.trim(),
            email: email.trim(),
            service: selectedService,
            message: message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`);
        }

        setSubmitState({
          status: 'success',
          message: 'Your inquiry has been sent successfully. Thank you for reaching out!',
        });
        setFullName('');
        setEmail('');
        setMessage('');
        setErrors({});
      } catch {
        setSubmitState({
          status: 'error',
          message:
            'Could not reach the form service right now. Please use WhatsApp or Email Directly on the left.',
        });
      }
      return;
    }

    // Option C: Genuine mailto: fallback (no fake network submission)
    triggerMailtoFallback();
  };

  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info & Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-6 reveal-item">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm uppercase tracking-wider text-muted-text">
              Contact
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-black text-balance">
              {siteConfig.contactSection.heading}
            </h2>
            <p className="font-body text-body-md text-muted-text text-pretty">
              {siteConfig.contactSection.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            {/* Prominent WhatsApp Hire Me Button */}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-4 px-5 py-4 rounded-lg bg-warm-yellow text-on-warm-yellow font-label text-label-lg hover:bg-warm-yellow-hover transition-colors duration-state-change shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  chat
                </span>
                <span>{siteConfig.contactSection.whatsappButtonLabel}</span>
              </span>
              <span className="font-mono text-label-sm">
                {isWhatsAppConfigured() ? `+${WHATSAPP_NUMBER}` : 'WhatsApp'}
              </span>
            </a>

            {/* Clickable Email Contact Option */}
            <a
              href={getMailtoUrl('Excel & Data Services Inquiry')}
              className="inline-flex items-center justify-between gap-4 px-5 py-4 rounded-lg bg-pure-white text-on-pure-white border border-border-subtle font-label text-label-lg hover:border-deep-black transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
            >
              <span className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  mail
                </span>
                <span>Email Directly</span>
              </span>
              <span className="font-mono text-label-sm text-muted-text truncate max-w-[180px] sm:max-w-none">
                {CONTACT_EMAIL}
              </span>
            </a>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="lg:col-span-7 bg-pure-white border border-border-subtle rounded-xl p-8 md:p-10 reveal-item">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-black">Full Name</span>
                <input
                  type="text"
                  name="fullName"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    if (submitState.status === 'error') setSubmitState({ status: 'idle' });
                  }}
                  required
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className={`w-full px-4 py-3 rounded-md bg-off-white text-on-off-white border font-body text-body-md placeholder:text-neutral-grey focus:outline-none focus:bg-pure-white focus:ring-1 transition-colors duration-state-change ${
                    errors.fullName
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-border-subtle focus:border-deep-black focus:ring-deep-black'
                  }`}
                />
                {errors.fullName && (
                  <span className="font-body text-label-sm text-error">{errors.fullName}</span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-deep-black">Email Address</span>
                <input
                  type="email"
                  name="email"
                  inputMode="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    if (submitState.status === 'error') setSubmitState({ status: 'idle' });
                  }}
                  required
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`w-full px-4 py-3 rounded-md bg-off-white text-on-off-white border font-body text-body-md placeholder:text-neutral-grey focus:outline-none focus:bg-pure-white focus:ring-1 transition-colors duration-state-change ${
                    errors.email
                      ? 'border-error focus:border-error focus:ring-error'
                      : 'border-border-subtle focus:border-deep-black focus:ring-deep-black'
                  }`}
                />
                {errors.email && (
                  <span className="font-body text-label-sm text-error">{errors.email}</span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-deep-black">Required Service</span>
              <select
                name="service"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3 rounded-md bg-off-white text-on-off-white border border-border-subtle font-body text-body-md focus:outline-none focus:bg-pure-white focus:border-deep-black focus:ring-1 focus:ring-deep-black transition-colors duration-state-change"
              >
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-lg text-deep-black">
                Project Description
              </span>
              <textarea
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  if (submitState.status === 'error') setSubmitState({ status: 'idle' });
                }}
                required
                placeholder="Briefly describe your spreadsheet task, raw file format, and what output you need..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full px-4 py-3 rounded-md bg-off-white text-on-off-white border font-body text-body-md placeholder:text-neutral-grey focus:outline-none focus:bg-pure-white focus:ring-1 transition-colors duration-state-change ${
                  errors.message
                    ? 'border-error focus:border-error focus:ring-error'
                    : 'border-border-subtle focus:border-deep-black focus:ring-deep-black'
                }`}
              />
              {errors.message && (
                <span className="font-body text-label-sm text-error">{errors.message}</span>
              )}
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-warm-yellow text-on-warm-yellow font-label text-label-lg hover:bg-warm-yellow-hover transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black disabled:opacity-60"
              >
                <span>
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
              </button>

              {submitState.status !== 'idle' && submitState.status !== 'submitting' && (
                <p
                  role="status"
                  className={`font-body text-body-sm font-semibold ${
                    submitState.status === 'success' ? 'text-success' : 'text-error'
                  }`}
                >
                  {submitState.message}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
