import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Trophy,
  X,
} from 'lucide-react';
import {
  achievementsData,
  type AchievementItem,
} from '../data/achievementsData';
import { getAdjacentAchievementId } from '../utils/portfolioLogic';

interface AchievementDetailModalProps {
  achievement: AchievementItem | null;
  onClose: () => void;
  onSelectAchievementById: (id: string) => void;
}

export function AchievementDetailModal({
  achievement,
  onClose,
  onSelectAchievementById,
}: AchievementDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    if (!achievement) {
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
  }, [achievement]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!achievement) {
      return;
    }
    const adjacentId = getAdjacentAchievementId(
      achievementsData,
      achievement.id,
      direction
    );
    if (adjacentId) {
      onSelectAchievementById(adjacentId);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      data-testid="achievement-detail-dialog"
      aria-labelledby="achievement-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className="constellation-dialog w-[min(94vw,680px)]"
    >
      {achievement && (
        <div className="flex max-h-[88vh] flex-col overflow-clip rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] shadow-2xl">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--divider)] px-5 py-5 sm:px-7">
            <div className="flex min-w-0 items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                {achievement.category === 'Certifications' ? (
                  <Award className="h-5 w-5" aria-hidden="true" />
                ) : achievement.category === 'Hackathons' ? (
                  <Trophy
                    className="h-5 w-5 text-[var(--accent-warm)]"
                    aria-hidden="true"
                  />
                ) : (
                  <CalendarDays className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                  <span>{achievement.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[var(--text-muted)]">
                    {achievement.date}
                  </span>
                </div>
                <h2
                  id="achievement-modal-title"
                  className="mt-1 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl"
                >
                  {achievement.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                  {achievement.issuer}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label="Previous achievement"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label="Next achievement"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                data-testid="achievement-modal-close-btn"
                aria-label="Close achievement detail modal"
                className="btn-surface inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Detail Body */}
          <div className="space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Optional Certificate Scan Image */}
            {achievement.certificateImage && (
              <div className="overflow-hidden rounded-xl border border-[var(--divider)] bg-[var(--bg-media)]">
                <img
                  src={achievement.certificateImage}
                  alt={`${achievement.title} credential preview`}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}

            {/* Structured Metadata Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  {achievement.issuerLabel}
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                  {achievement.issuer}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                  Date
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {achievement.date}
                </p>
              </div>

              {achievement.role && (
                <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Role
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {achievement.role}
                  </p>
                </div>
              )}

              {achievement.credentialCode && (
                <div className="rounded-xl border border-[var(--divider)] bg-[var(--bg-secondary)] p-3.5">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
                    Credential / Course Code
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
                    {achievement.credentialCode}
                  </p>
                </div>
              )}
            </div>

            {/* Full Description */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Details
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {achievement.details}
              </p>
            </div>

            {/* Tags */}
            <div>
              <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Topics &amp; Skills
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {achievement.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tech-pill rounded-full px-3 py-1 font-mono text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer with Sky-Cyan Direct LinkedIn Post Action */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--divider)] bg-[var(--bg-secondary)] px-5 py-4 sm:px-7">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
              <BadgeCheck
                className="h-3.5 w-3.5 text-[#0284c7] dark:text-[#38bdf8]"
                aria-hidden="true"
              />
              <span>Verified LinkedIn Activity · Press Esc to close</span>
            </span>

            <a
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="achievement-modal-post-link"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0284c7]/45 bg-[#0284c7] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-all hover:bg-[#0369a1] dark:border-[#38bdf8] dark:bg-[#38bdf8] dark:text-[#030408] dark:hover:bg-[#7dd3fc] dark:hover:shadow-[0_0_22px_rgba(56,189,248,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
            >
              <span>{achievement.linkLabel}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </dialog>
  );
}
