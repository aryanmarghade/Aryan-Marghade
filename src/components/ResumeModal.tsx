import { useEffect, useRef } from 'react';
import { Printer, X } from 'lucide-react';
import {
  certificationsData,
  EDUCATION_DATA,
  eventsData,
  PROFILE,
  projectsData,
  skillsData,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      data-print-resume="true"
      data-testid="resume-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-overlay)] p-4 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        data-print-resume-sheet="true"
        className="flex max-h-[90vh] w-full max-w-[820px] flex-col overflow-clip rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] shadow-2xl"
      >
        {/* Top Action Bar */}
        <div
          data-print-hide="true"
          className="flex items-center justify-between gap-4 border-b border-[var(--divider)] bg-[var(--bg-secondary)] px-6 py-4"
        >
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Curriculum Vitae · Print Ready
            </p>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-extrabold text-[var(--text-primary)]"
            >
              {PROFILE.displayName} — Resume Preview
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-accent inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="overflow-y-auto px-6 py-7 sm:px-9 space-y-6">
          <div className="flex flex-col gap-4 border-b border-[var(--divider)] pb-5 sm:flex-row sm:items-center sm:gap-5">
            <div
              data-testid="resume-avatar-container"
              className="profile-avatar-frame group relative h-20 w-20 shrink-0 overflow-hidden rounded-full sm:h-24 sm:w-24"
            >
              <img
                src={PROFILE.portrait}
                alt={PROFILE.portraitAlt}
                data-testid="resume-portrait-img"
                className="profile-avatar-img h-full w-full origin-top scale-[1.06] object-cover object-top group-hover:scale-[1.1]"
                loading="eager"
              />
              <div
                aria-hidden="true"
                className="profile-avatar-vignette pointer-events-none absolute inset-0 rounded-full"
              />
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {PROFILE.displayName}
              </h3>
              <p className="mt-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {PROFILE.heroSubtitle}
              </p>
              <p className="mt-2 font-mono text-xs text-[var(--text-secondary)]">
                {PROFILE.email} · {PROFILE.location} · github.com/aryanmarghade · linkedin.com/in/aryan-marghade
              </p>
            </div>
          </div>

          {/* Education */}
          <div>
            <h4 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
              Education
            </h4>
            {EDUCATION_DATA.map((edu) => (
              <div key={edu.id} className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {edu.institution} · {edu.location}
                  </p>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {edu.period} ({edu.status})
                </span>
              </div>
            ))}
          </div>

          {/* Selected Projects */}
          <div>
            <h4 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
              Featured Engineering Projects
            </h4>
            <div className="mt-3 space-y-3">
              {projectsData.map((project) => (
                <div key={project.id} className="border-l-2 border-[var(--accent-border)] pl-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {project.title} —{' '}
                      <span className="font-normal text-[var(--text-secondary)]">
                        {project.tagline}
                      </span>
                    </p>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {project.timeline}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {project.shortSummary}
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                    Stack: {project.techStack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h4 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
              Technical Skills
            </h4>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {skillsData.map((group) => (
                <p key={group.id} className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {group.title}:
                  </span>{' '}
                  {group.items.map((i) => i.name).join(', ')}
                </p>
              ))}
            </div>
          </div>

          {/* Certifications & Hackathons */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
                Certifications
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {certificationsData.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {cert.title}
                    </span>{' '}
                    · {cert.issuer} ({cert.issued})
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-bold tracking-[0.16em] text-[var(--accent)] uppercase">
                Hackathons &amp; Events
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                {eventsData.map((ev) => (
                  <li key={ev.id}>
                    <span className="font-semibold text-[var(--text-primary)]">
                      {ev.title}
                    </span>{' '}
                    · {ev.year}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
