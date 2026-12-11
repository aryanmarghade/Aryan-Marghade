import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE, SOCIAL_PROFILES } from '../data/portfolioData';
import { computeParallaxOffset } from '../utils/portfolioLogic';
import { ProfileIcon } from './ProfileIcons';

interface HeroSectionProps {
  entering?: boolean;
  onViewWork: () => void;
  onOpenResume: () => void;
}

function bpDelay(ms: number, durMs?: number): CSSProperties {
  const vars: Record<string, string> = { '--bp-delay': `${ms}ms` };
  if (durMs !== undefined) {
    vars['--bp-dur'] = `${durMs}ms`;
  }
  return vars as CSSProperties;
}

function wireDelay(ms: number): CSSProperties {
  return { '--wire-delay': `${ms}ms` } as CSSProperties;
}

export function HeroSection({
  entering = false,
  onViewWork,
  onOpenResume,
}: HeroSectionProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
  }, []);

  const handleHeroMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotionRef.current) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setParallax(computeParallaxOffset(normX, normY, 6));
  };

  const handleHeroMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      id="top"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative flex min-h-[calc(100vh-4.75rem)] items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-16">
        {/* Stage 2 (350–850ms): Transient Blueprint Layout Wireframe Sketch-In */}
        {entering && (
          <div
            aria-hidden="true"
            data-testid="blueprint-hero-wireframe"
            className="bp-wireframe-overlay pointer-events-none absolute -inset-x-1 -inset-y-5 z-0 rounded-2xl sm:inset-x-4 sm:-inset-y-6"
          >
            {/* Top & Bottom horizontal blueprint sketch rules */}
            <span
              style={wireDelay(360)}
              className="bp-wire-h absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-65"
            />
            <span
              style={wireDelay(440)}
              className="bp-wire-h absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent opacity-50"
            />
            {/* Left, Center-Split, and Right vertical blueprint sketch rules */}
            <span
              style={wireDelay(390)}
              className="bp-wire-v absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-[var(--accent)]/60 via-[var(--accent)]/25 to-transparent"
            />
            <span
              style={wireDelay(430)}
              className="bp-wire-v hidden lg:block absolute inset-y-0 left-[59%] w-[1px] bg-gradient-to-b from-transparent via-[var(--accent)]/40 to-transparent"
            />
            <span
              style={wireDelay(470)}
              className="bp-wire-v absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-[var(--accent)]/60 via-[var(--accent)]/25 to-transparent"
            />
            {/* Subtle corner blueprint crosshairs */}
            <span className="absolute -top-1 -left-1 h-2.5 w-2.5 border-t border-l border-[var(--accent)]" />
            <span className="absolute -top-1 -right-1 h-2.5 w-2.5 border-t border-r border-[var(--accent)]" />
            <span className="absolute -bottom-1 -left-1 h-2.5 w-2.5 border-b border-l border-[var(--accent)]" />
            <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 border-b border-r border-[var(--accent)]" />
          </div>
        )}

        {/* Left Copy Column */}
        <div className="relative z-10">
          <p
            style={entering ? bpDelay(740) : undefined}
            className={`font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase sm:text-[13px] ${
              entering ? 'bp-mask-rise' : ''
            }`}
          >
            {PROFILE.heroSubtitle}
          </p>

          <h1 className="mt-5 font-display text-4xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl lg:text-[64px] leading-[1.03]">
            <span
              style={entering ? bpDelay(820) : undefined}
              className={`inline-block ${entering ? 'bp-mask-rise' : ''}`}
            >
              Hi,
            </span>{' '}
            <span
              style={entering ? bpDelay(900) : undefined}
              className={`inline-block ${entering ? 'bp-mask-rise' : ''}`}
            >
              I&apos;m
            </span>{' '}
            <span className="block text-[var(--accent)] sm:inline">
              <span
                style={entering ? bpDelay(980) : undefined}
                className={`inline-block ${entering ? 'bp-mask-rise' : ''}`}
              >
                ARYAN
              </span>{' '}
              <span
                style={entering ? bpDelay(1070) : undefined}
                className={`inline-block ${entering ? 'bp-mask-rise' : ''}`}
              >
                MARGHADE
                <span className="text-[var(--accent-warm)]">.</span>
              </span>
            </span>
          </h1>

          <p
            style={entering ? bpDelay(1060) : undefined}
            className={`mt-6 max-w-2xl text-base text-[var(--text-secondary)] sm:text-lg leading-relaxed ${
              entering ? 'bp-pop-in' : ''
            }`}
          >
            {PROFILE.heroTagline}
          </p>

          {/* Primary & Secondary CTAs (sequential springy pop-in) */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onViewWork}
              data-testid="hero-view-work-btn"
              style={entering ? bpDelay(1160) : undefined}
              className={`btn-accent inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                entering ? 'bp-pop-in' : ''
              }`}
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              data-testid="hero-download-resume-btn"
              style={entering ? bpDelay(1240) : undefined}
              className={`btn-surface inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.12em] uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                entering ? 'bp-pop-in' : ''
              }`}
            >
              <Download className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Social Links Row (rapid sequential pop-in finishing at 1700ms) */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {SOCIAL_PROFILES.map((social, idx) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={`${social.label} (${social.handle})`}
                title={social.tooltip}
                style={entering ? bpDelay(1220 + idx * 35, 340) : undefined}
                className={`social-circle inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  entering ? 'bp-pop-in' : ''
                }`}
              >
                <ProfileIcon id={social.id} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Portrait Column with Rounded-Square Cyan Ring & Seamless Dark/Light Vignette */}
        <div className="relative z-10 flex justify-center lg:justify-end">
          <div
            data-testid="hero-portrait-frame"
            className="group relative w-full max-w-[350px]"
            style={{
              transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Subtle cyan-emerald ambient halo behind headshot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-75 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(circle at 38% 30%, rgba(56, 189, 248, 0.24), transparent 62%), radial-gradient(circle at 75% 78%, var(--accent-soft), transparent 60%)',
              }}
            />

            {/* Phase 2/3d: Blueprint Portrait Outline Flash (draws border before settling) */}
            {entering && (
              <div
                aria-hidden="true"
                data-testid="blueprint-portrait-outline"
                className="bp-portrait-flash pointer-events-none absolute -inset-[1px] z-20 rounded-2xl border border-[#38bdf8]"
                style={{
                  boxShadow:
                    '0 0 24px rgba(56, 189, 248, 0.35), inset 0 0 18px rgba(56, 189, 248, 0.14)',
                }}
              />
            )}

            <div
              className={`glass-card relative overflow-clip rounded-2xl p-2.5 ${
                entering ? 'bp-portrait-wipe' : ''
              }`}
            >
              <div
                data-testid="hero-avatar-container"
                className="profile-avatar-frame relative aspect-square w-full overflow-hidden rounded-xl"
              >
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.portraitAlt}
                  data-testid="hero-portrait-img"
                  className="profile-avatar-img h-full w-full origin-top scale-[1.06] object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.09]"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="profile-avatar-vignette pointer-events-none absolute inset-0"
                />
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                <span>SIT NAGPUR · CSE</span>
                <span className="text-[var(--accent-warm)]">2025 – 2029</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
