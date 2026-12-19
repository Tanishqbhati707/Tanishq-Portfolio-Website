import React from 'react';
import { siteConfig } from '../content/siteConfig';
import { services } from '../content/services';

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 md:py-24 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="flex flex-col gap-3 max-w-2xl reveal-item">
          <span className="font-label text-label-sm uppercase tracking-wider text-muted-text">
            {siteConfig.servicesSection.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-black">
            {siteConfig.servicesSection.heading}
          </h2>
          <p className="font-body text-body-md text-muted-text">
            {siteConfig.servicesSection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {services.map((service) => (
            <article
              key={service.id}
              className="reveal-item bg-pure-white text-on-pure-white border border-border-subtle rounded-lg p-7 flex flex-col gap-4 h-full transition-transform duration-card-hover ease-card-hover hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-md bg-warm-yellow-tint text-on-warm-yellow flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-deep-black">{service.title}</h3>
              <p className="font-body text-body-md text-muted-text">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
