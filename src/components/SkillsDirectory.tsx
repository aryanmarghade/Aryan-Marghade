import { skillsData } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { TechBadgeIcon } from './TechIcons';

export function SkillsDirectory() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="text-[var(--accent-warm)]">04</span>
            <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
            <span>Skills &amp; Technologies</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Technical stack &amp; tooling.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {skillsData.map((group, index) => (
            <Reveal
              key={group.id}
              delay={(index % 2) * 40}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-2.5 border-b border-[var(--divider)] pb-3.5">
                <span className="font-mono text-xs font-bold text-[var(--accent-warm)]">
                  {group.number}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]" aria-hidden="true">
                  —
                </span>
                <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                  {group.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {group.items.map((tech) => (
                  <span
                    key={tech.id}
                    className="tech-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-xs font-medium"
                  >
                    <TechBadgeIcon
                      id={tech.id}
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                    />
                    <span>{tech.name}</span>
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
