import React from 'react';
import { siteConfig } from '../content/siteConfig';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start reveal-item">
        <div className="lg:col-span-4 flex flex-col gap-3">
          <span className="font-label text-label-sm uppercase tracking-wider text-muted-text">
            {siteConfig.about.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-black">
            {siteConfig.about.heading}
          </h2>
          <div className="w-12 h-1 rounded-full bg-warm-yellow mt-1" />
        </div>

        <div className="lg:col-span-8 bg-pure-white border border-border-subtle rounded-xl p-8 md:p-10 flex flex-col gap-5">
          {siteConfig.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`font-body text-body-lg text-pretty ${
                index === 0 ? 'text-deep-black' : 'text-muted-text'
              }`}
            >
              {paragraph}
            </p>
          ))}

          <div className="flex flex-wrap gap-2.5 pt-3 border-t border-border-subtle">
            {siteConfig.about.highlights.map((tag, index) => (
              <span
                key={tag}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${
                  index === 1
                    ? 'bg-warm-yellow-tint text-on-warm-yellow'
                    : 'bg-off-white border border-border-subtle text-deep-black'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
