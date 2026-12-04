import React from 'react';
import { siteConfig, getWhatsAppUrl, getMailtoUrl } from '../content/siteConfig';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-deep-black text-on-deep-black border-t border-border-dark py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-1.5">
          <span className="font-headline text-title-lg text-on-deep-black">
            {siteConfig.brandLogoText}
            <span className="text-warm-yellow">.</span>
          </span>
          <span className="font-body text-body-sm text-muted-text-on-dark">
            {siteConfig.brandLabel}
          </span>
        </div>

        <nav aria-label="Footer Quick Navigation" className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-body-sm text-muted-text-on-dark hover:text-warm-yellow transition-colors duration-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-warm-yellow hover:underline"
          >
            WhatsApp
          </a>
          <span className="text-border-dark" aria-hidden="true">
            |
          </span>
          <a
            href={getMailtoUrl('Excel & Data Services Inquiry')}
            className="font-label text-label-lg text-on-deep-black hover:text-warm-yellow transition-colors duration-state-change"
          >
            Email
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-8 pt-6 border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-body-sm text-muted-text-on-dark">
          © {siteConfig.footer.copyrightYear} {siteConfig.ownerName}. All rights reserved.
        </p>
        <p className="font-mono text-label-sm text-muted-text-on-dark">
          {siteConfig.footer.tagline}
        </p>
      </div>
    </footer>
  );
};
