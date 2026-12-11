import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  computeMagneticPull,
  decodeStatusText,
  getNextRoleIndex,
  shouldTriggerSplashEnterKey,
  type ThemeMode,
} from '../utils/portfolioLogic';

interface IntroSplashProps {
  visible: boolean;
  theme: ThemeMode;
  handoffToBoot?: boolean;
  onToggleTheme: () => void;
  onBeginExit?: () => void;
  onEnter: () => void;
}

const TOTAL_TRANSITION_MS = 1720;
const REDUCED_TRANSITION_MS = 200;
const HANDOFF_TRANSITION_MS = 280;
const REDUCED_HANDOFF_MS = 120;
const ROLE_CYCLE_MS = 2800;

const KINETIC_ROLES = [
  'FULL-STACK SYSTEMS ENGINEER',
  'CYBERSECURITY & EDR BUILDER',
  'EMBEDDED IOT & ESP32 TINKERER',
] as const;

const TELEMETRY_COORDS = 'INDIA · 20.59°N 78.96°E';

function cssVars(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}

export function IntroSplash({
  visible,
  theme,
  handoffToBoot = false,
  onToggleTheme,
  onBeginExit,
  onEnter,
}: IntroSplashProps) {
  const [exiting, setExiting] = useState(false);
  const [rendered, setRendered] = useState(visible);
  const [decodedStatus, setDecodedStatus] = useState<string>(PROFILE.splashStatus);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);

  const exitTimerRef = useRef<number | null>(null);
  const exitingRef = useRef(false);
  const bgLayerRef = useRef<HTMLDivElement | null>(null);
  const magneticRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (visible) {
      setRendered(true);
      setExiting(false);
      exitingRef.current = false;
      setActiveRoleIndex(0);
      if (!handoffToBoot) {
        document.body.classList.add('no-scroll');
      }
    } else if (!handoffToBoot) {
      document.body.classList.remove('no-scroll');
    }

    return () => {
      if (!handoffToBoot) {
        document.body.classList.remove('no-scroll');
      }
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, [visible, handoffToBoot]);

  // Brief monospace character-decode effect for the status pill (150–450ms)
  useEffect(() => {
    if (!visible || !rendered) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDecodedStatus(PROFILE.splashStatus);
      return;
    }

    const target = PROFILE.splashStatus;
    const decodeDelayMs = 150;
    const decodeDurationMs = 310;
    let rafId: number | null = null;
    let frame = 0;
    const startTime = performance.now();

    setDecodedStatus(decodeStatusText(target, 0, 0));

    const tick = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed < decodeDelayMs) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (elapsed - decodeDelayMs) / decodeDurationMs);
      frame += 1;
      setDecodedStatus(decodeStatusText(target, progress, frame));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [visible, rendered]);

  // Smoothly cycle the monospace role switcher every 2.8 seconds
  useEffect(() => {
    if (!visible || !rendered || exiting) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveRoleIndex((prev) => getNextRoleIndex(prev, KINETIC_ROLES.length));
    }, ROLE_CYCLE_MS);

    return () => window.clearInterval(intervalId);
  }, [visible, rendered, exiting]);

  const handleEnter = useCallback(() => {
    if (exitingRef.current) {
      return;
    }
    exitingRef.current = true;
    setExiting(true);
    if (!handoffToBoot) {
      onBeginExit?.();
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = handoffToBoot
      ? prefersReducedMotion
        ? REDUCED_HANDOFF_MS
        : HANDOFF_TRANSITION_MS
      : prefersReducedMotion
        ? REDUCED_TRANSITION_MS
        : TOTAL_TRANSITION_MS;

    exitTimerRef.current = window.setTimeout(() => {
      if (!handoffToBoot) {
        document.body.classList.remove('no-scroll');
      }
      setRendered(false);
      onEnter();
    }, duration);
  }, [handoffToBoot, onBeginExit, onEnter]);

  // Bind Enter key while the Intro Splash is active
  useEffect(() => {
    if (!visible || !rendered || exiting) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const activeEl =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      if (
        !shouldTriggerSplashEnterKey({
          key: event.key,
          repeat: event.repeat,
          metaKey: event.metaKey,
          ctrlKey: event.ctrlKey,
          altKey: event.altKey,
          shiftKey: event.shiftKey,
          defaultPrevented: event.defaultPrevented,
          activeTagName: activeEl?.tagName ?? null,
          activeTestId: activeEl?.dataset.testid ?? null,
        })
      ) {
        return;
      }

      event.preventDefault();
      handleEnter();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, rendered, exiting, handleEnter]);

  // Zero-re-render pointer spotlight tracking on the circuit-grid background
  const handleStagePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const layer = bgLayerRef.current;
      if (!layer) {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      const x = Math.round(event.clientX - rect.left);
      const y = Math.round(event.clientY - rect.top);
      layer.style.setProperty('--spot-x', `${x}px`);
      layer.style.setProperty('--spot-y', `${y}px`);
    },
    []
  );

  // Subtle magnetic pull on CTA hover
  const handleCtaPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const wrap = magneticRef.current;
      if (!wrap || exitingRef.current) {
        return;
      }
      const pull = computeMagneticPull(
        event.clientX,
        event.clientY,
        wrap.getBoundingClientRect(),
        7
      );
      wrap.style.setProperty('--mag-x', `${pull.x}px`);
      wrap.style.setProperty('--mag-y', `${pull.y}px`);
    },
    []
  );

  const handleCtaPointerLeave = useCallback(() => {
    const wrap = magneticRef.current;
    if (!wrap) {
      return;
    }
    wrap.style.setProperty('--mag-x', '0px');
    wrap.style.setProperty('--mag-y', '0px');
  }, []);

  if (!rendered) {
    return null;
  }

  const isDark = theme === 'dark';

  return (
    <div
      data-testid="intro-splash"
      data-exiting={exiting ? 'true' : 'false'}
      role="region"
      aria-label="Portfolio Introduction"
      className={`fixed inset-0 z-50 overflow-hidden ${exiting ? 'pointer-events-none' : ''}`}
    >
      {/* Opaque Splash Surface (stays opaque during boot handoff, dissolves during blueprint scan) */}
      <div
        onPointerMove={handleStagePointerMove}
        className={`bp-splash-surface relative flex min-h-screen h-full w-full flex-col overflow-y-auto overflow-x-hidden bg-[var(--bg-primary)] ${
          exiting && !handoffToBoot ? 'is-exiting' : ''
        }`}
      >
        {/* Interactive Circuit-Grid, Cursor Spotlight & Data-Pulse Streaks */}
        <div
          ref={bgLayerRef}
          aria-hidden="true"
          data-testid="splash-circuit-bg"
          style={cssVars({ '--spot-x': '50vw', '--spot-y': '46vh' })}
          className="ks-grid-fade pointer-events-none fixed inset-0 overflow-hidden"
        >
          {/* Base Soft Ambient Studio Haze */}
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse 56% 50% at 18% 16%, rgba(16, 185, 129, 0.12), transparent 68%), radial-gradient(ellipse 50% 44% at 84% 80%, rgba(245, 158, 11, 0.08), rgba(99, 102, 241, 0.05) 45%, transparent 72%)'
                : 'radial-gradient(ellipse 56% 50% at 18% 16%, rgba(5, 150, 105, 0.09), transparent 68%), radial-gradient(ellipse 50% 44% at 84% 80%, rgba(217, 119, 6, 0.07), rgba(99, 102, 241, 0.04) 45%, transparent 72%)',
            }}
          />

          {/* Architectural Dot-and-Grid Matrix */}
          <div
            className="ks-grid-pattern absolute inset-0 opacity-75"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 90% 84% at 50% 50%, #000 48%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 90% 84% at 50% 50%, #000 48%, transparent 100%)',
            }}
          />

          {/* GPU-Composited Mouse-Reactive Emerald Radial Spotlight Glow */}
          <div
            className="ks-spotlight-orb absolute top-0 left-0 h-[520px] w-[520px] rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0.07) 36%, transparent 70%)'
                : 'radial-gradient(circle, rgba(5, 150, 105, 0.15) 0%, rgba(5, 150, 105, 0.05) 36%, transparent 70%)',
            }}
          />

          {/* 4 Luminous Emerald Data-Pulse Streaks gliding along 48px grid tracks */}
          <span
            data-testid="splash-data-pulse"
            className="ks-pulse-h absolute left-0 top-[192px] h-[2px] w-48 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            data-testid="splash-data-pulse"
            className="ks-pulse-h-rev absolute left-0 bottom-[192px] h-[2px] w-52 rounded-full"
            style={{
              background:
                'linear-gradient(270deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            data-testid="splash-data-pulse"
            className="ks-pulse-v absolute top-0 left-[192px] w-[2px] h-48 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            data-testid="splash-data-pulse"
            className="ks-pulse-v-rev absolute top-0 right-[240px] w-[2px] h-52 rounded-full"
            style={{
              background:
                'linear-gradient(0deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
        </div>

        {/* Inner Stage Content (collapses cleanly during ~1.7s Live Blueprint Assembly exit) */}
        <div
          className={`bp-splash-content relative z-10 flex min-h-screen w-full flex-col justify-between p-4 sm:p-7 lg:p-9 ${
            exiting ? 'is-exiting' : ''
          }`}
        >
          {/* Minimal Top Bar: Circular AM Monogram (Left) | Telemetry + Theme Toggle (Right) */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-2 pt-3 sm:gap-3 sm:px-6 sm:pt-4">
            <span
              data-testid="splash-brand-monogram"
              aria-label="AM"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-extrabold tracking-[0.06em] text-[var(--accent)] shadow-[0_0_18px_var(--accent-glow)] select-none sm:h-10 sm:w-10 sm:text-[13px]"
            >
              AM
            </span>

            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <span
                data-testid="splash-telemetry-tag"
                className="font-mono text-[9px] font-medium tracking-[0.04em] text-[var(--text-muted)] tabular-nums whitespace-nowrap select-none sm:text-[11px] sm:tracking-[0.14em]"
              >
                {TELEMETRY_COORDS}
              </span>

              <button
                type="button"
                onClick={onToggleTheme}
                data-testid="splash-theme-toggle"
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="btn-surface inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase whitespace-nowrap shrink-0 cursor-pointer sm:gap-2 sm:px-3.5 sm:py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun
                      className="h-3.5 w-3.5 text-[var(--accent-warm)]"
                      aria-hidden="true"
                    />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon
                      className="h-3.5 w-3.5 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Vertically & Horizontally Centered Kinetic Hero Stack */}
          <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-3 py-10 text-center sm:px-6">
            {/* 150–450ms: Status Pill with Monospace Character-Decode Effect */}
            <p
              data-testid="splash-status-pill"
              className="ks-status-drop inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase sm:text-[11px]"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="tabular-nums">{decodedStatus}</span>
            </p>

            {/* 250–700ms: Masked Line-Container Display Headline with Periodic Emerald Shimmer */}
            <h1 className="mt-6 font-display text-[52px] font-bold tracking-[-0.045em] leading-[0.9] sm:text-[84px] md:text-[102px] lg:text-[116px]">
              <span className="block overflow-hidden pb-1">
                <span
                  style={cssVars({ '--ks-delay': '250ms' })}
                  className="ks-line-reveal block text-[var(--text-primary)]"
                >
                  ARYAN
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  style={cssVars({ '--ks-delay': '340ms' })}
                  className="ks-line-reveal block"
                >
                  <span className="relative inline-block text-[var(--accent)]">
                    <span>MARGHADE</span>
                    <span
                      aria-hidden="true"
                      className="ks-shimmer-overlay pointer-events-none absolute inset-0 select-none"
                    >
                      MARGHADE
                    </span>
                  </span>
                </span>
              </span>
            </h1>

            {/* 450–800ms: Animated Monospace Role Switcher (2.8s cycle) */}
            <div
              style={cssVars({ '--ks-delay': '450ms' })}
              className="ks-fade-rise mt-4 flex h-7 items-center justify-center overflow-hidden"
            >
              <div
                key={activeRoleIndex}
                data-testid="splash-role-switcher"
                aria-live="polite"
                className="ks-role-enter inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent)] uppercase sm:text-[13px]"
              >
                <span
                  className="h-px w-4 bg-[var(--accent-border)]"
                  aria-hidden="true"
                />
                <span>{KINETIC_ROLES[activeRoleIndex]}</span>
                <span
                  className="h-px w-4 bg-[var(--accent-border)]"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 650–950ms: Sharp 6px CTA with Border-Glow Sweep, Magnetic Pull & Integrated [ENTER ↵] Badge */}
            <div className="ks-cta-scale mt-9 flex items-center justify-center">
              <div
                ref={magneticRef}
                onPointerMove={handleCtaPointerMove}
                onPointerLeave={handleCtaPointerLeave}
                className="ks-magnetic-wrap inline-block p-2"
              >
                <button
                  type="button"
                  onClick={handleEnter}
                  data-testid="enter-portfolio-btn"
                  className={`btn-accent ks-cta-btn group inline-flex items-center gap-2.5 rounded-[6px] py-3.5 pl-6 pr-4 font-mono text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                    exiting ? 'splash-btn-pulse' : ''
                  }`}
                >
                  <span className="relative z-10">Enter Portfolio</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <kbd
                    data-testid="splash-enter-badge"
                    className="relative z-10 ml-1 inline-flex items-center border-l border-current/25 pl-3 font-mono text-[10px] font-medium tracking-[0.08em] opacity-85"
                  >
                    [ENTER ↵]
                  </kbd>
                </button>
              </div>
            </div>
          </div>

          {/* Balanced Bottom Spacer matching Top Bar height so hero stays mathematically centered */}
          <div aria-hidden="true" className="h-9 sm:h-11" />
        </div>
      </div>

      {/* Crisp 2px Horizontal Emerald Scanner Line (only when IntroSplash directly reveals portfolio) */}
      {exiting && !handoffToBoot && (
        <div
          aria-hidden="true"
          data-testid="blueprint-scanner-line"
          className="bp-scanner-beam pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, var(--accent) 18%, #6ee7b7 50%, var(--accent) 82%, transparent 100%)',
            boxShadow:
              '0 0 18px var(--accent), 0 0 38px var(--accent-glow), 0 -10px 26px var(--accent-soft)',
          }}
        />
      )}
    </div>
  );
}
