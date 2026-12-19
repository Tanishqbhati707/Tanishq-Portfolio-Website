import React from 'react';
import { siteConfig } from '../content/siteConfig';
import { projects, ExcelProject } from '../content/projects';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface ProjectsSectionProps {
  onSelectProject: (project: ExcelProject) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const workbookCountFormatted = String(projects.length).padStart(2, '0');

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 reveal-item">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-label text-label-sm uppercase tracking-wider text-muted-text">
              {siteConfig.projectsSection.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-black">
              {siteConfig.projectsSection.heading}
            </h2>
            <p className="font-body text-body-md text-muted-text">
              {siteConfig.projectsSection.description}
            </p>
          </div>
          <span className="font-mono text-body-sm text-muted-text">
            {workbookCountFormatted} Workbooks
          </span>
        </div>

        {/* Prominent 2-column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="project-card reveal-item bg-pure-white text-on-pure-white border border-border-subtle rounded-lg overflow-hidden flex flex-col justify-between h-full cursor-pointer transition-transform duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                {/* Before/After Interactive Preview Area */}
                <div className="relative border-b border-border-subtle overflow-hidden">
                  <BeforeAfterSlider
                    beforeImage={project.beforeImage}
                    afterImage={project.afterImage}
                    beforeAlt={project.beforeAlt}
                    afterAlt={project.afterAlt}
                    projectTitle={project.title}
                    heightClassName="h-56 sm:h-64"
                    stopCardClickPropagation={true}
                  />
                  <span className="pointer-events-none absolute bottom-3 left-3 z-10 px-3 py-1 rounded-full bg-deep-black/90 text-on-deep-black font-label text-label-sm">
                    {project.category}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-6 flex flex-col gap-2.5">
                  <h3 className="font-title text-title-lg text-deep-black">
                    {project.title}
                  </h3>
                  <p className="font-body text-body-md text-muted-text">
                    {project.overview}
                  </p>
                </div>
              </div>

              {/* Card Action Footer */}
              <footer className="px-6 py-4 bg-pure-white border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-deep-black hover:text-muted-text transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black rounded-sm px-1 py-0.5"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {project.demoVideo ? 'play_circle' : 'visibility'}
                  </span>
                  <span>{project.demoVideo ? 'Video Overview & Details' : 'View Details'}</span>
                </button>

                <a
                  href={project.excelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={project.downloadFilename}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-md bg-warm-yellow text-on-warm-yellow font-label text-label-lg hover:bg-warm-yellow-hover transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-black"
                >
                  <span>{project.ctaLabel ?? 'View Full Excel Project ↗'}</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
