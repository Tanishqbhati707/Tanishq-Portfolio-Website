import React from 'react';
import { siteConfig } from '../content/siteConfig';
import { services } from '../content/services';
import { projects } from '../content/projects';

const GRID_PREVIEW_ROWS = [
  { row: 1, field: 'Order_ID', structure: 'Standardised', stateColor: 'bg-success', highlight: false, shaded: false },
  { row: 2, field: 'Date_ISO', structure: 'DD-MM-YYYY', stateColor: 'bg-success', highlight: false, shaded: true },
  { row: 3, field: 'Category', structure: 'Pivot Ready', stateColor: 'bg-warm-yellow', highlight: true, shaded: false },
  { row: 4, field: 'Net_Total', structure: 'Numeric', stateColor: 'bg-success', highlight: false, shaded: true },
];

export const HeroSection: React.FC = () => {
  const projectCountFormatted = String(projects.length).padStart(2, '0');
  const serviceCountFormatted = String(services.length).padStart(2, '0');

  return (
    <section
      id="home"
      className="bg-deep-black text-on-deep-black py-16 md:py-24 border-b border-border-dark"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div>
            <span
              role="status"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-charcoal-surface border border-border-dark text-warm-yellow font-label text-label-sm"
            >
              <span className="w-2 h-2 rounded-full bg-warm-yellow" />
              <span>{siteConfig.hero.badge}</span>
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-deep-black text-balance">
            {siteConfig.hero.headline}
          </h1>

          <p className="font-body text-body-lg text-muted-text-on-dark max-w-prose text-pretty">
            {siteConfig.hero.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-warm-yellow text-on-warm-yellow font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-warm-yellow-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-yellow"
            >
              <span>{siteConfig.hero.primaryCta}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-charcoal-surface text-on-deep-black border border-border-dark font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-warm-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-yellow"
            >
              <span>{siteConfig.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Genuine Portfolio Counts (Dynamically Driven) */}
          <div className="grid grid-cols-2 gap-6 pt-8 mt-4 border-t border-border-dark max-w-md">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-headline-md text-warm-yellow tabular-nums">
                {projectCountFormatted}
              </span>
              <span className="font-body text-body-sm text-muted-text-on-dark">
                Featured Excel Projects
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-headline-md text-warm-yellow tabular-nums">
                {serviceCountFormatted}
              </span>
              <span className="font-body text-body-sm text-muted-text-on-dark">
                Core Services
              </span>
            </div>
          </div>
        </div>

        {/* Right Spreadsheet-Inspired Abstract Visual */}
        <div className="lg:col-span-5" aria-hidden="true">
          <div className="bg-charcoal-surface border border-border-dark rounded-xl p-5 flex flex-col gap-4 shadow-xl">
            {/* Formula Bar Motif */}
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-md bg-deep-black border border-border-dark">
              <span className="font-mono text-label-sm text-warm-yellow px-2 py-0.5 rounded bg-charcoal-surface border border-border-dark">
                B2
              </span>
              <span className="font-mono text-label-sm text-muted-text-on-dark">fx</span>
              <span className="font-mono text-body-sm text-on-deep-black truncate">
                =TRIM(PROPER(CLEAN(A2)))
              </span>
            </div>

            {/* Abstract Structured Grid Motif */}
            <div className="rounded-lg overflow-hidden border border-border-dark bg-deep-black">
              <div className="grid grid-cols-12 bg-charcoal-surface border-b border-border-dark text-label-sm font-mono text-muted-text-on-dark">
                <div className="col-span-1 py-2 text-center border-r border-border-dark">#</div>
                <div className="col-span-4 py-2 px-3 border-r border-border-dark">FIELD</div>
                <div className="col-span-4 py-2 px-3 border-r border-border-dark">STRUCTURE</div>
                <div className="col-span-3 py-2 px-3 text-right">STATE</div>
              </div>
              {GRID_PREVIEW_ROWS.map((item, idx) => (
                <div
                  key={item.row}
                  className={`grid grid-cols-12 text-body-sm font-mono items-center ${
                    idx < GRID_PREVIEW_ROWS.length - 1 ? 'border-b border-border-dark' : ''
                  } ${item.shaded ? 'bg-charcoal-surface/40' : ''}`}
                >
                  <div className="col-span-1 py-3 text-center text-muted-text-on-dark border-r border-border-dark">
                    {item.row}
                  </div>
                  <div className="col-span-4 py-3 px-3 text-on-deep-black border-r border-border-dark truncate">
                    {item.field}
                  </div>
                  <div
                    className={`col-span-4 py-3 px-3 border-r border-border-dark truncate ${
                      item.highlight ? 'text-warm-yellow' : 'text-muted-text-on-dark'
                    }`}
                  >
                    {item.structure}
                  </div>
                  <div className="col-span-3 py-3 px-3 text-right">
                    <span className={`inline-block w-2.5 h-2.5 rounded-full ${item.stateColor}`} />
                  </div>
                </div>
              ))}
            </div>

            {/* Sheet Tabs Motif */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-sm bg-deep-black border border-border-dark font-mono text-label-sm text-muted-text-on-dark">
                  Raw_Data
                </span>
                <span className="px-3 py-1 rounded-sm bg-warm-yellow text-on-warm-yellow font-mono text-label-sm font-bold">
                  Cleaned_Table
                </span>
                <span className="px-3 py-1 rounded-sm bg-deep-black border border-border-dark font-mono text-label-sm text-muted-text-on-dark">
                  Pivot_Summary
                </span>
              </div>
              <span className="font-mono text-label-sm text-muted-text-on-dark">100%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
