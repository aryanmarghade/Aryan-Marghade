import type {
  CertificationCategory,
  CertificationItem,
  ProjectItem,
} from '../data/portfolioData';
import type {
  AchievementCategory,
  AchievementItem,
} from '../data/achievementsData';

export type ThemeMode = 'light' | 'dark';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactSubmissionRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

export interface CommandItem {
  id: string;
  label: string;
  group: 'Navigation' | 'Projects' | 'Achievements' | 'Quick Actions';
  keywords: string[];
  shortcut?: string;
  subtitle?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const THEME_STORAGE_KEY = 'aryan-portfolio-theme';

export function resolveInitialTheme(
  storedValue: string | null | undefined
): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return 'dark';
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

export interface SplashKeyGuardInput {
  key: string;
  repeat?: boolean;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
  shiftKey?: boolean;
  defaultPrevented?: boolean;
  activeTagName?: string | null;
  activeTestId?: string | null;
}

/**
 * Determines whether a keydown event on the Intro Splash screen should
 * trigger the portfolio entry transition without hijacking other focused controls.
 */
export function shouldTriggerSplashEnterKey(
  input: SplashKeyGuardInput
): boolean {
  if (
    input.key !== 'Enter' ||
    input.repeat ||
    input.metaKey ||
    input.ctrlKey ||
    input.altKey ||
    input.shiftKey ||
    input.defaultPrevented
  ) {
    return false;
  }

  const tag = (input.activeTagName ?? '').toUpperCase();
  const isOtherInteractiveControl =
    input.activeTestId !== 'enter-portfolio-btn' &&
    (tag === 'BUTTON' ||
      tag === 'A' ||
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT');

  return !isOtherInteractiveControl;
}

const DECODE_GLYPHS = '01ABCDEFX/#_';

/**
 * Produces a deterministic monospace character-decode frame between 0 and 1.
 * Spaces and bullet separators stay intact so pill width never jitters.
 */
export function decodeStatusText(
  target: string,
  progress: number,
  frameSeed = 0
): string {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped >= 1) {
    return target;
  }
  const lockedCount = Math.floor(clamped * target.length);
  let out = '';
  for (let i = 0; i < target.length; i += 1) {
    const ch = target[i];
    if (i < lockedCount || ch === ' ' || ch === '•' || ch === '·') {
      out += ch;
    } else {
      const idx = Math.abs(i * 7 + frameSeed * 3) % DECODE_GLYPHS.length;
      out += DECODE_GLYPHS[idx];
    }
  }
  return out;
}

/**
 * Computes a clamped magnetic pull offset in pixels toward a pointer position
 * relative to an element's bounding box.
 */
export function computeMagneticPull(
  pointerX: number,
  pointerY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxPx = 7
): { x: number; y: number } {
  if (rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0 };
  }
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const normX = Math.max(-1, Math.min(1, (pointerX - centerX) / (rect.width / 2)));
  const normY = Math.max(-1, Math.min(1, (pointerY - centerY) / (rect.height / 2)));
  return {
    x: Number((normX * maxPx).toFixed(2)) || 0,
    y: Number((normY * maxPx).toFixed(2)) || 0,
  };
}

/**
 * Advances the splash role switcher index cyclically.
 */
export function getNextRoleIndex(currentIndex: number, totalRoles: number): number {
  if (totalRoles <= 0) {
    return 0;
  }
  return (currentIndex + 1) % totalRoles;
}

export const TERMINAL_BOOT_DURATION_MS = 4000;

export interface TerminalBootStep {
  id: string;
  atMs: number;
  prefix: string;
  text: string;
  tone: 'command' | 'ok' | 'ready';
}

export const TERMINAL_BOOT_STEPS: TerminalBootStep[] = [
  {
    id: 'cmd',
    atMs: 120,
    prefix: '$',
    text: './init-workspace --host=aryan.sh --mode=studio',
    tone: 'command',
  },
  {
    id: 'runtime',
    atMs: 550,
    prefix: '[OK]',
    text: 'Mounting portfolio core · React + TypeScript runtime',
    tone: 'ok',
  },
  {
    id: 'projects',
    atMs: 1150,
    prefix: '[OK]',
    text: 'Indexing 9 engineering builds (WardenX, Vission Academy, TechFix, PEHI)',
    tone: 'ok',
  },
  {
    id: 'skills',
    atMs: 1780,
    prefix: '[OK]',
    text: 'Loading 24 stack modules & 4 verified credentials',
    tone: 'ok',
  },
  {
    id: 'events',
    atMs: 2420,
    prefix: '[OK]',
    text: 'Syncing hackathon records · IIT Roorkee, Adobe, CodeVita',
    tone: 'ok',
  },
  {
    id: 'blueprint',
    atMs: 3060,
    prefix: '[OK]',
    text: 'Calibrating Live Blueprint Assembly renderer',
    tone: 'ok',
  },
  {
    id: 'ready',
    atMs: 3620,
    prefix: 'READY',
    text: 'System initialized — launching portfolio...',
    tone: 'ready',
  },
];

export interface BootProgressState {
  ratio: number;
  percent: number;
  visibleCount: number;
  isComplete: boolean;
}

/**
 * Pure deterministic calculation of terminal boot progress and visible log lines
 * over the 4-second boot window.
 */
export function getBootProgressState(
  elapsedMs: number,
  durationMs = TERMINAL_BOOT_DURATION_MS,
  steps: TerminalBootStep[] = TERMINAL_BOOT_STEPS
): BootProgressState {
  const safeDuration = Math.max(1, durationMs);
  const clampedElapsed = Math.max(0, Math.min(safeDuration, elapsedMs));
  const ratio = clampedElapsed / safeDuration;
  const percent = Math.min(100, Math.round(ratio * 100));
  const visibleCount = steps.filter((step) => clampedElapsed >= step.atMs).length;
  return {
    ratio,
    percent,
    visibleCount,
    isComplete: elapsedMs >= safeDuration,
  };
}

/**
 * Computes clamped pixel parallax offsets from normalized cursor coordinates in [-1, 1].
 */
export function computeParallaxOffset(
  normX: number,
  normY: number,
  maxPx = 6
): { x: number; y: number } {
  const clampedX = Math.max(-1, Math.min(1, normX));
  const clampedY = Math.max(-1, Math.min(1, normY));
  return {
    x: Number((clampedX * maxPx).toFixed(2)) || 0,
    y: Number((clampedY * maxPx).toFixed(2)) || 0,
  };
}

export function filterCertifications(
  items: CertificationItem[],
  category: CertificationCategory
): CertificationItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getCertificationCounts(
  items: CertificationItem[]
): Record<CertificationCategory, number> {
  return {
    All: items.length,
    Cybersecurity: filterCertifications(items, 'Cybersecurity').length,
    'AI / ML': filterCertifications(items, 'AI / ML').length,
    Development: filterCertifications(items, 'Development').length,
    Programs: filterCertifications(items, 'Programs').length,
  };
}

export function filterAchievements(
  items: AchievementItem[],
  category: AchievementCategory
): AchievementItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getAchievementCounts(
  items: AchievementItem[]
): Record<AchievementCategory, number> {
  return {
    All: items.length,
    Certifications: filterAchievements(items, 'Certifications').length,
    Hackathons: filterAchievements(items, 'Hackathons').length,
    'Events & Workshops': filterAchievements(items, 'Events & Workshops').length,
  };
}

export function getAdjacentAchievementId(
  items: AchievementItem[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (items.length === 0) {
    return null;
  }
  const index = items.findIndex((item) => item.id === currentId);
  if (index === -1) {
    return items[0].id;
  }
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (index + delta + items.length) % items.length;
  return items[nextIndex].id;
}

export function getAdjacentProjectId(
  projects: ProjectItem[],
  currentId: string,
  direction: 'next' | 'prev'
): string | null {
  if (projects.length === 0) {
    return null;
  }
  const index = projects.findIndex((p) => p.id === currentId);
  if (index === -1) {
    return projects[0].id;
  }
  const delta = direction === 'next' ? 1 : -1;
  const nextIndex = (index + delta + projects.length) % projects.length;
  return projects[nextIndex].id;
}

/**
 * Returns true only when a project specifies a real deployed live URL
 * distinct from its GitHub repository URL.
 */
export function hasDeployedLiveUrl(
  project: Pick<ProjectItem, 'liveUrl' | 'githubUrl'>
): boolean {
  const live = project.liveUrl?.trim();
  if (!live) {
    return false;
  }
  const github = project.githubUrl.trim();
  return live !== github;
}

export function filterCommandItems<T extends CommandItem>(
  items: T[],
  query: string
): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return items;
  }

  return items.filter((item) => {
    const haystack = [
      item.label,
      item.group,
      item.subtitle ?? '',
      ...item.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function validateContactForm(
  values: ContactFormValues
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactFormErrors): boolean {
  return Boolean(errors.name || errors.email || errors.message);
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a crisp, self-contained vector SVG data URL representing a certificate
 * credential styled in the Carbon & Emerald-Amber Studio aesthetic.
 */
export function buildCertificateSvgDataUrl(
  cert: CertificationItem,
  recipientName = 'Aryan Marghade'
): string {
  const safeTitle = escapeXml(cert.title);
  const safeIssuer = escapeXml(cert.issuer);
  const safeCategory = escapeXml(cert.category.toUpperCase());
  const safeIssued = escapeXml(cert.issued);
  const safeCredential = escapeXml(cert.credentialId);
  const safeRecipient = escapeXml(recipientName);
  const safeSkills = escapeXml(cert.skills.join('  •  '));
  const accent = cert.category === 'Programs' || cert.category === 'AI / ML' ? '#F59E0B' : '#10B981';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#09090B"/>
      <stop offset="55%" stop-color="#121215"/>
      <stop offset="100%" stop-color="#0A0A0D"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1" fill="#ffffff" fill-opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="1200" height="800" fill="url(#bg)"/>
  <rect width="1200" height="800" fill="url(#dots)"/>
  <rect width="1200" height="800" fill="url(#glow)"/>
  <rect x="36" y="36" width="1128" height="728" rx="18" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>
  <rect x="52" y="52" width="1096" height="696" rx="12" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1"/>
  <text x="96" y="132" fill="${accent}" font-family="monospace" font-size="18" font-weight="700" letter-spacing="4">VERIFIED CERTIFICATE  /  ${safeCategory}</text>
  <line x1="96" y1="158" x2="210" y2="158" stroke="${accent}" stroke-width="3"/>
  <text x="96" y="234" fill="#A1A1AA" font-family="sans-serif" font-size="22" font-weight="500">Issued by ${safeIssuer}</text>
  <text x="96" y="308" fill="#FAFAFA" font-family="sans-serif" font-size="44" font-weight="700">${safeTitle}</text>
  <text x="96" y="392" fill="#A1A1AA" font-family="sans-serif" font-size="20">Awarded to</text>
  <text x="96" y="454" fill="#FAFAFA" font-family="sans-serif" font-size="52" font-weight="700">${safeRecipient}</text>
  <line x1="96" y1="490" x2="620" y2="490" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
  <text x="96" y="544" fill="#D4D4D8" font-family="monospace" font-size="18">${safeSkills}</text>
  <rect x="96" y="616" width="320" height="82" rx="10" fill="#18181B" fill-opacity="0.85" stroke="#ffffff" stroke-opacity="0.1"/>
  <text x="120" y="648" fill="#71717A" font-family="monospace" font-size="13" letter-spacing="2">CREDENTIAL ID</text>
  <text x="120" y="678" fill="#FAFAFA" font-family="monospace" font-size="17" font-weight="700">${safeCredential}</text>
  <rect x="444" y="616" width="230" height="82" rx="10" fill="#18181B" fill-opacity="0.85" stroke="#ffffff" stroke-opacity="0.1"/>
  <text x="468" y="648" fill="#71717A" font-family="monospace" font-size="13" letter-spacing="2">ISSUED</text>
  <text x="468" y="678" fill="${accent}" font-family="monospace" font-size="17" font-weight="700">${safeIssued}</text>
  <circle cx="1028" cy="648" r="56" fill="${accent}" fill-opacity="0.12" stroke="${accent}" stroke-width="2"/>
  <circle cx="1028" cy="648" r="42" fill="none" stroke="${accent}" stroke-dasharray="4 4" stroke-opacity="0.75" stroke-width="1.5"/>
  <text x="1028" y="644" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="13" font-weight="700" letter-spacing="2">VERIFIED</text>
  <text x="1028" y="665" text-anchor="middle" fill="#FAFAFA" font-family="monospace" font-size="12">${safeIssued}</text>
</svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
