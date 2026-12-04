import React, { useState } from 'react';
import { siteConfig, getWhatsAppUrl } from '../content/siteConfig';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-deep-black border-b border-border-dark">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-headline text-base sm:text-title-lg text-on-deep-black tracking-tight flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-yellow rounded-sm"
        >
          <span>{siteConfig.brandLogoText}</span>
          <span className="text-warm-yellow">.</span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-body text-body-sm transition-colors duration-state-change hover:text-warm-yellow focus-visible:outline-none focus-visible:text-warm-yellow ${
                index === 0 ? 'text-on-deep-black' : 'text-muted-text-on-dark'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-md bg-warm-yellow text-on-warm-yellow font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-warm-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-deep-black"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              chat
            </span>
            <span>Hire Me</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-charcoal-surface text-on-deep-black border border-border-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-yellow"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-deep-black border-t border-border-dark px-6 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-body text-body-md py-1.5 transition-colors duration-state-change hover:text-warm-yellow ${
                  index === 0 ? 'text-on-deep-black' : 'text-muted-text-on-dark'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
