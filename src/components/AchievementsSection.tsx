import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  CalendarDays,
  ExternalLink,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  LINKEDIN_ACTIVITY_URL,
  achievementsData,
  type AchievementCategory,
  type AchievementItem,
  type AchievementRecordCategory,
} from '../data/achievementsData';
import {
  filterAchievements,
  getAchievementCounts,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface AchievementsSectionProps {
  onSelectAchievement: (item: AchievementItem) => void;
}

function CategoryIcon({
  category,
  className,
}: {
  category: AchievementRecordCategory;
  className?: string;
}) {
  if (category === 'Certifications') {
    return <Award className={className} aria-hidden="true" />;
  }
  if (category === 'Hackathons') {
    return <Trophy className={className} aria-hidden="true" />;
  }
  return <CalendarDays className={className} aria-hidden="true" />;
}

export function AchievementsSection({
  onSelectAchievement,
}: AchievementsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<AchievementCategory>('All');

  const counts = useMemo(() => getAchievementCounts(achievementsData), []);
  const visibleItems = useMemo(
    () => filterAchievements(achievementsData, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="achievements"
      data-testid="achievements-section"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                <span className="text-[var(--accent-warm)]">07</span>
                <span
                  className="h-px w-8 bg-[var(--accent-border)]"
                  aria-hidden="true"
                />
                <span>Verified Activity</span>
                <a
                  href={LINKEDIN_ACTIVITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="verified-linkedin-badge"
                  aria-label="Verified LinkedIn Activity — open Aryan Marghade LinkedIn profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#0284c7]/35 bg-[#0284c7]/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0284c7] normal-case transition-all hover:border-[#0284c7] hover:bg-[#0284c7]/15 dark:border-[#38bdf8]/40 dark:bg-[#38bdf8]/10 dark:text-[#38bdf8] dark:hover:border-[#38bdf8] dark:hover:bg-[#38bdf8]/18 dark:hover:shadow-[0_0_16px_rgba(56,189,248,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                >
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>[Verified LinkedIn Activity]</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-80" aria-hidden="true" />
                </a>
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                Certifications, Hackathons &amp; Events.
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm text-[var(--text-secondary)] leading-relaxed">
                Verified credentials, engineering hackathons, conferences, and workshops. Filter by category, inspect full details, or jump directly to the original LinkedIn post.
              </p>
            </div>

            {/* Filterable Category Tabs */}
            <div
              role="group"
              aria-label="Filter certifications, hackathons, and events by category"
              className="flex flex-wrap gap-2"
            >
              {ACHIEVEMENT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    data-testid={`achievement-filter-${slug}`}
                    className={`rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive ? 'btn-accent' : 'tech-pill'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="ml-1.5 opacity-75">
                      ({counts[category]})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Filterable Responsive Card Grid */}
        <div
          data-testid="achievements-grid"
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item) => {
            const isHackathon = item.category === 'Hackathons';
            const badgeAccentClass = isHackathon
              ? 'border-[var(--accent-warm-border)] bg-[var(--accent-warm-soft)] text-[var(--accent-warm)]'
              : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]';

            return (
              <article
                key={item.id}
                data-testid={`achievement-card-${item.id}`}
                className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* Clickable Main Body -> Opens Detail Modal */}
                <button
                  type="button"
                  onClick={() => onSelectAchievement(item)}
                  data-testid={`achievement-open-${item.id}`}
                  aria-label={`View details for ${item.title}`}
                  className="flex w-full flex-1 flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-lg"
                >
                  {/* Top Monospace Category & Date Row */}
                  <div className="flex w-full items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${badgeAccentClass}`}
                    >
                      <CategoryIcon
                        category={item.category}
                        className="h-3 w-3 shrink-0"
                      />
                      <span>{item.category}</span>
                    </span>

                    <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                      {item.date}
                    </span>
                  </div>

                  {/* Title & Issuer/Organizer */}
                  <h3 className="mt-4 font-display text-[17px] font-bold leading-snug tracking-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                    {item.issuer}
                  </p>

                  {(item.role || item.credentialCode) && (
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {item.role && (
                        <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                          {item.role}
                        </span>
                      )}
                      {item.credentialCode && (
                        <span className="rounded border border-[var(--divider)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-strong)]">
                          CODE · {item.credentialCode}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Details Excerpt */}
                  <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {item.details}
                  </p>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tech-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>

                {/* Card Footer: Details Trigger + Direct Sky-Cyan LinkedIn Post Hyperlink */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--divider)] pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectAchievement(item)}
                    className="font-mono text-[11px] font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded"
                  >
                    Details
                  </button>

                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`achievement-link-${item.id}`}
                    aria-label={`${item.linkLabel} for ${item.title} on LinkedIn (opens in new tab)`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#0284c7]/35 bg-[#0284c7]/10 px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0284c7] transition-all hover:border-[#0284c7] hover:bg-[#0284c7]/18 dark:border-[#38bdf8]/35 dark:bg-[#38bdf8]/10 dark:text-[#38bdf8] dark:hover:border-[#38bdf8] dark:hover:bg-[#38bdf8]/20 dark:hover:shadow-[0_0_18px_rgba(56,189,248,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38bdf8]"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
