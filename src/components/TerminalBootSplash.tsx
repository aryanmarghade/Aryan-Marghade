import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  getBootProgressState,
  TERMINAL_BOOT_DURATION_MS,
  TERMINAL_BOOT_STEPS,
  type ThemeMode,
} from '../utils/portfolioLogic';

interface TerminalBootSplashProps {
  visible: boolean;
  theme: ThemeMode;
  onBeginExit: () => void;
  onComplete: () => void;
}

const TOTAL_BLUEPRINT_EXIT_MS = 1720;
const REDUCED_EXIT_MS = 200;
const UI_TEXT_THROTTLE_MS = 65;

export function TerminalBootSplash({
  visible,
  theme,
  onBeginExit,
  onComplete,
}: TerminalBootSplashProps) {
  const [exiting, setExiting] = useState(false);
  const [percent, setPercent] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState('0.0');

  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const onBeginExitRef = useRef(onBeginExit);
  const onCompleteRef = useRef(onComplete);

  onBeginExitRef.current = onBeginExit;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!visible) {
      setExiting(false);
      setPercent(0);
      setVisibleCount(0);
      setElapsedSeconds('0.0');
      return;
    }

    setExiting(false);
    setPercent(0);
    setVisibleCount(0);
    setElapsedSeconds('0.0');
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let exitTimerId: number | null = null;
    let finished = false;
    let lastUiSync = 0;
    let lastVisibleCount = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (finished) {
        return;
      }

      const elapsed = now - startTime;
      const state = getBootProgressState(
        elapsed,
        TERMINAL_BOOT_DURATION_MS,
        TERMINAL_BOOT_STEPS
      );

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${state.ratio.toFixed(4)})`;
      }

      const shouldSyncUi =
        state.isComplete ||
        state.visibleCount !== lastVisibleCount ||
        now - lastUiSync >= UI_TEXT_THROTTLE_MS;

      if (shouldSyncUi) {
        lastUiSync = now;
        lastVisibleCount = state.visibleCount;
        setPercent(state.percent);
        setVisibleCount(state.visibleCount);
        const clampedSec = Math.min(
          TERMINAL_BOOT_DURATION_MS / 1000,
          elapsed / 1000
        );
        setElapsedSeconds(clampedSec.toFixed(1));
      }

      if (state.isComplete) {
        finished = true;
        setPercent(100);
        setVisibleCount(TERMINAL_BOOT_STEPS.length);
        setElapsedSeconds((TERMINAL_BOOT_DURATION_MS / 1000).toFixed(1));
        setExiting(true);
        onBeginExitRef.current();

        const exitDuration = prefersReducedMotion
          ? REDUCED_EXIT_MS
          : TOTAL_BLUEPRINT_EXIT_MS;

        exitTimerId = window.setTimeout(() => {
          onCompleteRef.current();
        }, exitDuration);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      finished = true;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (exitTimerId !== null) {
        window.clearTimeout(exitTimerId);
      }
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  const isDark = theme === 'dark';
  const visibleSteps = TERMINAL_BOOT_STEPS.slice(0, visibleCount);
  const totalSecondsLabel = (TERMINAL_BOOT_DURATION_MS / 1000).toFixed(1);

  return (
    <div
      data-testid="terminal-boot-splash"
      data-exiting={exiting ? 'true' : 'false'}
      role="status"
      aria-live="polite"
      aria-label="Welcome — loading portfolio workspace"
      className={`fixed inset-0 z-50 overflow-hidden ${exiting ? 'pointer-events-none' : ''}`}
    >
      {/* Opaque Studio Surface that dissolves behind the sweeping emerald scanner line at 4.0s */}
      <div
        className={`bp-splash-surface relative flex min-h-screen h-full w-full flex-col overflow-y-auto overflow-x-hidden bg-[var(--bg-primary)] ${
          exiting ? 'is-exiting' : ''
        }`}
      >
        {/* Subtle Studio Haze, 24px Dot Matrix & Gliding Emerald Data-Pulse Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse 56% 50% at 18% 16%, rgba(16, 185, 129, 0.12), transparent 68%), radial-gradient(ellipse 50% 44% at 84% 80%, rgba(245, 158, 11, 0.08), rgba(99, 102, 241, 0.05) 45%, transparent 72%)'
                : 'radial-gradient(ellipse 56% 50% at 18% 16%, rgba(5, 150, 105, 0.09), transparent 68%), radial-gradient(ellipse 50% 44% at 84% 80%, rgba(217, 119, 6, 0.07), rgba(99, 102, 241, 0.04) 45%, transparent 72%)',
            }}
          />

          <div
            className="ks-grid-pattern absolute inset-0 opacity-70"
            style={{
              WebkitMaskImage:
                'radial-gradient(ellipse 90% 84% at 50% 50%, #000 48%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 90% 84% at 50% 50%, #000 48%, transparent 100%)',
            }}
          />

          <span
            className="ks-pulse-h absolute left-0 top-[192px] h-[2px] w-48 rounded-full"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            className="ks-pulse-h-rev absolute left-0 bottom-[192px] h-[2px] w-52 rounded-full"
            style={{
              background:
                'linear-gradient(270deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            className="ks-pulse-v absolute top-0 left-[192px] w-[2px] h-48 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
          <span
            className="ks-pulse-v-rev absolute top-0 right-[240px] w-[2px] h-52 rounded-full"
            style={{
              background:
                'linear-gradient(0deg, transparent 0%, var(--accent-glow) 35%, var(--accent) 88%, #a7f3d0 100%)',
            }}
          />
        </div>

        {/* Inner Boot Stage Content */}
        <div
          className={`bp-splash-content relative z-10 flex min-h-screen w-full flex-col justify-between p-3 sm:p-7 lg:p-9 ${
            exiting ? 'is-exiting' : ''
          }`}
        >
          {/* Minimal Top Bar matching Splash 1 */}
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-1.5 pt-3 sm:gap-3 sm:px-6 sm:pt-4">
            <span
              data-testid="boot-brand-monogram"
              aria-label="AM"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-extrabold tracking-[0.06em] text-[var(--accent)] shadow-[0_0_18px_var(--accent-glow)] select-none sm:h-10 sm:w-10 sm:text-[13px]"
            >
              AM
            </span>

            <span className="font-mono text-[9px] font-medium tracking-[0.06em] text-[var(--text-muted)] uppercase tabular-nums whitespace-nowrap sm:text-[11px] sm:tracking-[0.12em]">
              SESSION INIT · {elapsedSeconds}s / {totalSecondsLabel}s
            </span>
          </div>

          {/* Centered Welcome Header + Terminal Console */}
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-1 py-8 sm:px-4">
            {/* Welcome Greeting */}
            <div className="tb-line-in mb-6 text-left sm:mb-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                Initializing Workspace · {PROFILE.displayName}
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-5xl">
                Welcome<span className="text-[var(--accent)]">.</span>
              </h1>
              <p className="mt-2 text-sm text-[var(--text-secondary)] sm:text-[15px]">
                Preparing {PROFILE.name}&apos;s engineering portfolio environment...
              </p>
            </div>

            {/* Studio Terminal Window */}
            <div
              data-testid="terminal-boot-console"
              className="w-full overflow-hidden rounded-xl border border-[var(--card-border)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)]"
            >
              {/* Terminal Chrome Header */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--divider)] bg-[var(--bg-secondary)] px-3.5 py-2.5 sm:gap-3 sm:px-4">
                <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--text-muted)]/35" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-warm)]/65" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]/80" />
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10px] text-[var(--text-secondary)] sm:text-[11px]">
                    <Terminal
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span className="truncate">aryan@sit-nagpur: ~/portfolio</span>
                  </div>
                </div>

                <span
                  data-testid="boot-elapsed-timer"
                  className="shrink-0 font-mono text-[10px] text-[var(--text-muted)] tabular-nums sm:text-[11px]"
                >
                  {elapsedSeconds}s / {totalSecondsLabel}s
                </span>
              </div>

              {/* Streaming Terminal Log Lines */}
              <div className="min-h-[230px] px-3.5 py-4 font-mono text-[11px] leading-relaxed sm:min-h-[248px] sm:px-5 sm:py-5 sm:text-xs">
                <ul
                  data-testid="terminal-boot-lines"
                  className="space-y-2.5 text-left"
                >
                  {visibleSteps.map((step) => (
                    <li
                      key={step.id}
                      className="tb-line-in flex items-start gap-2.5"
                    >
                      <span
                        className={`shrink-0 font-semibold ${
                          step.tone === 'ready'
                            ? 'text-[var(--accent-warm)]'
                            : 'text-[var(--accent)]'
                        }`}
                      >
                        {step.prefix}
                      </span>
                      <span
                        className={
                          step.tone === 'command' || step.tone === 'ready'
                            ? 'min-w-0 flex-1 text-[var(--text-primary)] font-medium break-words'
                            : 'min-w-0 flex-1 text-[var(--text-secondary)] break-words'
                        }
                      >
                        {step.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {!exiting && (
                  <div
                    aria-hidden="true"
                    className="mt-3 flex items-center gap-2 text-[var(--text-muted)]"
                  >
                    <span className="font-semibold text-[var(--accent)]">$</span>
                    <span className="tb-cursor-blink inline-block h-3.5 w-2 rounded-[1px] bg-[var(--accent)]" />
                  </div>
                )}
              </div>

              {/* Bottom Progress Strip */}
              <div className="border-t border-[var(--divider)] bg-[var(--bg-secondary)] px-4 py-3 sm:px-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-[var(--text-secondary)]">
                    {percent >= 100
                      ? 'Launch sequence ready — opening portfolio'
                      : 'Loading portfolio modules...'}
                  </span>
                  <span
                    data-testid="boot-progress-percent"
                    className="font-semibold text-[var(--accent)] tabular-nums"
                  >
                    {percent}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label="Portfolio loading progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--divider)]"
                >
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left rounded-full bg-[var(--accent)] will-change-transform"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Balanced Bottom Spacer */}
          <div aria-hidden="true" className="h-9 sm:h-11" />
        </div>
      </div>

      {/* Crisp 2px Horizontal Emerald Scanner Line sweeping once down the viewport at 4.0s */}
      {exiting && (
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
