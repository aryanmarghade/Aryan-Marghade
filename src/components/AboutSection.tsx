import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="text-[var(--accent-warm)]">01</span>
            <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
            <span>About Me</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Engineering across software, security, and silicon.
          </h2>
        </Reveal>

        {/* Concise 2-Paragraph Bio with Circular Headshot */}
        <Reveal className="glass-card mt-10 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="shrink-0">
              <div
                data-testid="about-avatar-container"
                className="profile-avatar-frame group relative h-28 w-28 overflow-hidden rounded-full sm:h-32 sm:w-32"
              >
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.portraitAlt}
                  data-testid="about-portrait-img"
                  className="profile-avatar-img h-full w-full origin-top scale-[1.06] object-cover object-top group-hover:scale-[1.1]"
                  loading="lazy"
                />
                <div
                  aria-hidden="true"
                  className="profile-avatar-vignette pointer-events-none absolute inset-0 rounded-full"
                />
              </div>
            </div>

            <div className="space-y-5 text-base text-[var(--text-secondary)] leading-relaxed">
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
