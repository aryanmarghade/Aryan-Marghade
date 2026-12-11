import { ArrowUpRight, BookOpen, Code2, ExternalLink } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/portfolioData';
import { hasDeployedLiveUrl } from '../utils/portfolioLogic';
import { Reveal } from './Reveal';
import { ProjectLogo } from './TechIcons';

interface ProjectsShowcaseProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsShowcase({ onSelectProject }: ProjectsShowcaseProps) {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                <span className="text-[var(--accent-warm)]">03</span>
                <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
                <span>Featured Projects</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                Selected systems &amp; builds.
              </h2>
            </div>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Click any card to open the full Case Study modal
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, index) => {
            const isLiveDeployed = hasDeployedLiveUrl(project);
            return (
              <Reveal key={project.id} delay={(index % 3) * 35} className="h-full">
                <article
                  role="button"
                  tabIndex={0}
                  data-testid={`project-card-${project.id}`}
                  aria-label={`Open Case Study for ${project.title}`}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="glass-card group flex h-full cursor-pointer flex-col overflow-clip rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {/* Thumbnail Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-media)]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30"
                    />

                    {/* Top Overlay Badges */}
                    <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                      <span className="rounded-md border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-amber-300 backdrop-blur-md">
                        {project.number}
                      </span>
                      <span
                        data-testid={`project-badge-${project.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 backdrop-blur-md"
                      >
                        {isLiveDeployed && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                            aria-hidden="true"
                          />
                        )}
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                            <ProjectLogo logoKey={project.logoKey} className="h-4.5 w-4.5" />
                          </span>
                          <div>
                            <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                              {project.title}
                            </h3>
                            <p className="font-mono text-[11px] text-[var(--text-muted)] line-clamp-1">
                              {project.tagline}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-3.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {project.shortSummary}
                      </p>

                      {/* Top 4 Tech Pills */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="tech-pill rounded-full px-2.5 py-1 font-mono text-[10px] font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Direct Action Buttons (stopPropagation) */}
                    <div className="mt-5 flex items-center gap-2.5 border-t border-[var(--divider)] pt-4">
                      {isLiveDeployed && project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          data-testid={`project-primary-cta-${project.id}`}
                          className="btn-accent inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold tracking-wide"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.stopPropagation();
                            onSelectProject(project);
                          }}
                          data-testid={`project-primary-cta-${project.id}`}
                          className="btn-accent inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold tracking-wide cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Case Study</span>
                        </button>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="btn-surface inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold tracking-wide"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
