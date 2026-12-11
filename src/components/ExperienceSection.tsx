import { experienceData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="text-[var(--accent-warm)]">02</span>
            <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
            <span>Experience</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Hands-on engineering track.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {experienceData.map((item, index) => (
            <Reveal
              key={item.id}
              delay={index * 45}
              className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-warm)]">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                    {item.focus}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[var(--text-primary)]">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[var(--divider)]">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="tech-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
