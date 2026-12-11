import { useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  X,
} from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/portfolioData';
import { getAdjacentProjectId, hasDeployedLiveUrl } from '../utils/portfolioLogic';
import { ProjectLogo } from './TechIcons';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProjectById: (id: string) => void;
}

export function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProjectById,
}: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (!project) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }

    if (!dialog.open) {
      dialog.showModal();
    }
    document.body.classList.add('no-scroll');

    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [project]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!project) {
      return;
    }
    const adjacentId = getAdjacentProjectId(projectsData, project.id, direction);
    if (adjacentId) {
      onSelectProjectById(adjacentId);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      data-testid="project-case-study-dialog"
      aria-labelledby="case-study-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="constellation-dialog w-[min(94vw,760px)]"
    >
      {project && (
        <div className="flex max-h-[88vh] flex-col overflow-clip rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] shadow-2xl">
          {/* Modal Header (Image-Free Case Study Presentation) */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--divider)] px-6 py-5 sm:px-8">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <ProjectLogo logoKey={project.logoKey} className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                  <span>Project {project.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.badge}</span>
                </div>
                <h2
                  id="case-study-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous project"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next project"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                data-testid="case-study-close-btn"
                aria-label="Close Case Study modal"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Body */}
          <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
            {/* Metadata Grid: Timeline, Role, Association */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Timeline
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {project.timeline}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Role
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {project.role}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Association
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {project.association}
                </p>
              </div>
            </div>

            {/* Overview */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Overview
              </h3>
              <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed sm:text-[15px]">
                {project.overview}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Key Features
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-[var(--text-secondary)] leading-relaxed"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Tech Stack */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Tech Stack
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="tech-pill rounded-full px-3 py-1 font-mono text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[var(--divider)] bg-[var(--bg-secondary)] px-6 py-4 sm:px-8">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                hasDeployedLiveUrl(project) ? 'btn-surface' : 'btn-accent'
              } inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase`}
            >
              <Code2
                className={`h-4 w-4 ${hasDeployedLiveUrl(project) ? 'text-[var(--accent)]' : ''}`}
                aria-hidden="true"
              />
              <span>Source Code</span>
            </a>
            {hasDeployedLiveUrl(project) && project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Launch Live Demo</span>
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
