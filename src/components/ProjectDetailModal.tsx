import React, { useEffect, useRef } from 'react';
import { ExcelProject } from '../content/projects';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ProjectDetailModalProps {
  project: ExcelProject | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the close button for keyboard accessibility
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-deep-black/75 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-describedby="modalOverview"
        onClick={(e) => e.stopPropagation()}
        className="modal-panel-enter w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-pure-white text-on-pure-white border border-border-subtle shadow-2xl"
      >
        <div className="p-5 sm:p-8 flex flex-col gap-6">
          {/* Modal Header */}
          <header className="flex items-start justify-between gap-4 pb-5 border-b border-border-subtle">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm uppercase tracking-wider text-muted-text">
                {project.category}
              </span>
              <h2
                id="modalTitle"
                className="font-headline text-headline-lg-mobile sm:text-headline-md text-deep-black"
              >
                {project.title}
              </h2>
              <p
                id="modalOverview"
                className="font-body text-body-md text-muted-text max-w-2xl"
              >
                {project.overview}
              </p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project detail modal"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-off-white text-on-off-white border border-border-subtle hover:bg-deep-black hover:text-on-deep-black transition-colors duration-state-change shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          {/* Interactive Video Overview (when available) */}
          {project.demoVideo && (
            <section
              aria-label="Interactive Dashboard Video Overview"
              className="flex flex-col gap-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warm-yellow text-on-warm-yellow font-label text-label-sm">
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      play_circle
                    </span>
                    VIDEO OVERVIEW
                  </span>
                  <span className="font-mono text-label-sm text-muted-text">
                    Filters, slicers, macros &amp; views in action
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle overflow-hidden bg-deep-black">
                <video
                  key={project.demoVideo}
                  src={project.demoVideo}
                  controls
                  preload="metadata"
                  playsInline
                  poster={project.afterImage}
                  className="w-full max-h-[460px] object-contain bg-deep-black"
                >
                  Your browser does not support embedded video playback.
                </video>
              </div>
            </section>
          )}

          {/* Large Interactive Before / After Comparison Area */}
          <section
            aria-label="Before and After Spreadsheet Comparison"
            className="flex flex-col gap-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-deep-black text-on-deep-black font-label text-label-sm">
                  BEFORE: Raw Spreadsheet Data
                </span>
                <span className="px-3 py-1 rounded-full bg-success text-on-success font-label text-label-sm">
                  AFTER: Organised / Processed Spreadsheet Data
                </span>
              </div>
              <span className="font-mono text-label-sm text-muted-text">
                Drag slider or use arrow keys to compare
              </span>
            </div>

            <div className="rounded-xl border border-border-subtle overflow-hidden">
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                beforeAlt={project.beforeAlt}
                afterAlt={project.afterAlt}
                projectTitle={project.title}
                heightClassName="h-[260px] sm:h-[380px] md:h-[440px]"
              />
            </div>
          </section>

          {/* Project Objective, Work Performed, Excel Tools Used */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            <div className="md:col-span-7 flex flex-col gap-4">
              <div>
                <h3 className="font-title text-title-md text-deep-black mb-1.5">
                  Objective
                </h3>
                <p className="font-body text-body-md text-muted-text">
                  {project.objective}
                </p>
              </div>
              <div>
                <h3 className="font-title text-title-md text-deep-black mb-1.5">
                  Work Performed
                </h3>
                <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-muted-text">
                  {project.workPerformed.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 bg-off-white border border-border-subtle rounded-lg p-5 flex flex-col gap-4 h-fit">
              <h3 className="font-title text-title-md text-deep-black">
                Excel Tools Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.excelToolsUsed.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-pure-white border border-border-subtle font-label text-label-sm text-deep-black"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <footer className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border-subtle">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-md bg-off-white text-on-off-white border border-border-subtle font-label text-label-lg hover:border-deep-black transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
            >
              Close
            </button>

            <a
              href={project.excelUrl}
              target="_blank"
              rel="noopener noreferrer"
              download={project.downloadFilename}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-warm-yellow text-on-warm-yellow font-label text-label-lg hover:bg-warm-yellow-hover transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
            >
              <span>{project.ctaLabel ?? 'View Full Excel Project ↗'}</span>
            </a>
          </footer>
        </div>
      </div>
    </div>
  );
};
