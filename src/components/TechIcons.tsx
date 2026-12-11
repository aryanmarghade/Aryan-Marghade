import type { ProjectLogoKey } from '../data/portfolioData';

export function ProjectLogo({
  logoKey,
  className = 'h-5 w-5',
}: {
  logoKey: ProjectLogoKey;
  className?: string;
}) {
  switch (logoKey) {
    case 'nexusflow':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="5" cy="6" r="2.5" />
          <circle cx="19" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M7.5 6h9M6.5 8.2 10.6 15.8M17.5 8.2 13.4 15.8" />
        </svg>
      );
    case 'wardenx':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M12 3 4.5 6v6c0 4.5 3.1 7.9 7.5 9 4.4-1.1 7.5-4.5 7.5-9V6L12 3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'vission':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M4 19h16" />
          <path d="M7 16v-5" />
          <path d="M12 16V8" />
          <path d="M17 16v-9" />
          <circle cx="17" cy="5" r="1.5" />
        </svg>
      );
    case 'techfix':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" />
          <path d="M10 12h4M12 10v4" />
        </svg>
      );
    case 'airmouse':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="m7 7 10 10-5 4V3l5 4L7 17" />
          <path d="M19.5 9.5a4 4 0 0 1 0 5" />
        </svg>
      );
    case 'telemetry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M2 12h4l2.5-6 4 12 2.5-6H22" />
          <circle cx="19" cy="6" r="2" />
        </svg>
      );
    case 'pehi':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="8" height="7" rx="1.5" />
          <rect x="13" y="4" width="8" height="7" rx="1.5" />
          <rect x="3" y="13" width="18" height="7" rx="1.5" />
          <path d="M7 16.5h4M15 16.5h2" />
        </svg>
      );
    case 'webchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" />
          <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />
        </svg>
      );
    case 'qrmenu':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
          <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
          <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
          <path d="M14 14h2.5v2.5H14zM18.5 14h2M14 18.5h2M18 18h2.5v2.5H18z" />
        </svg>
      );
    case 'grocery':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="9" cy="19.5" r="1.5" />
          <circle cx="17.5" cy="19.5" r="1.5" />
          <path d="M3 4h2.5l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.4-1.1L21 7.5H6.5" />
        </svg>
      );
  }
}

export function TechBadgeIcon({
  id,
  className = 'h-4 w-4',
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M12 3c-3 0-4 1.3-4 3v2h5v1H7c-2 0-4 1.4-4 4s1.5 4 4 4h2v-2c0-1.5 1.2-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6c0-1.7-1.4-3-3.5-3H12Z" />
          <circle cx="10.2" cy="5.8" r="0.8" fill="currentColor" />
          <path d="M12 21c3 0 4-1.3 4-3v-2h-5v-1h6c2 0 4-1.4 4-4s-1.5-4-4-4h-2" />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M12 2 4 6.5v11L12 22l8-4.5v-11L12 2Z" />
          <path d="M15.2 9.4a4.2 4.2 0 1 0 0 5.2" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10 10v5.2a1.8 1.8 0 0 1-2.6 1.6" />
          <path d="M16.5 11.2c-.4-.7-1.1-1-1.9-1-1 0-1.7.6-1.7 1.4 0 1.8 3.8 1 3.8 3.2 0 1.2-.9 2-2.2 2-1.1 0-1.9-.5-2.3-1.3" />
        </svg>
      );
    case 'sql':
    case 'postgresql':
    case 'mysql':
    case 'sqlite':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" />
          <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M8 8h8l-.4 4H9.5l.2 2.5L12 15.3l2.3-.8.2-1.7" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3Z" />
          <path d="M8 8h8l-1 8-3 1-3-1-.3-2" />
          <path d="M9 12h6" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5v-7l8 9.5" />
          <path d="M15 8.5v4" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9" />
          <path d="M13 6.5 8.5 13h4l-1.5 4.5 4.5-6.5h-4L13 6.5Z" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M12 2.5 4 7v10l8 4.5 8-4.5V7l-8-4.5Z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case 'docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M3 13h15.5c1.5 0 2.5-.8 3-2-1-.4-2.2-.2-2.8.4" />
          <path d="M4 13c.5 3.6 3.1 6 7 6 4.8 0 7.7-2.6 8.5-6" />
          <rect x="6" y="9" width="3" height="3" />
          <rect x="10" y="9" width="3" height="3" />
          <rect x="14" y="9" width="3" height="3" />
          <rect x="10" y="5.5" width="3" height="3" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="12" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.3a3.5 3.5 0 0 1 3.5 3.5v.3" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="m7 9 3 3-3 3" />
          <path d="M12.5 15h4.5" />
        </svg>
      );
    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="m16.5 3 4 2v14l-4 2-9-8.5 9-9.5Z" />
          <path d="m3.5 8.5 4 3.5-4 3.5" />
        </svg>
      );
    case 'playwright':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M4 6.5c2.5-1.5 6-1.5 8.5 0v5.8a4.8 4.8 0 0 1-8.5 3V6.5Z" />
          <path d="M12.5 8.2c2.3-1.2 5.2-1.2 7.5 0v5.5a4.5 4.5 0 0 1-7.5 2.7" />
        </svg>
      );
    case 'esp32':
    case 'arduino':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'n8n':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <circle cx="5" cy="12" r="2.2" />
          <circle cx="12" cy="7" r="2.2" />
          <circle cx="19" cy="12" r="2.2" />
          <circle cx="12" cy="17" r="2.2" />
          <path d="M7 10.8 10.2 8.2M13.8 8.2 17 10.8M7 13.2l3.2 2.6M13.8 15.8 17 13.2" />
        </svg>
      );
    case 'ollama':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M8 9V5.5a1.5 1.5 0 0 1 3 0V7h2V5.5a1.5 1.5 0 0 1 3 0V9a5 5 0 0 1 2 4v3a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-3a5 5 0 0 1 2-4Z" />
          <circle cx="10" cy="13" r="0.8" fill="currentColor" />
          <circle cx="14" cy="13" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'gemini':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="M12 2c1.4 5.2 4.8 8.6 10 10-5.2 1.4-8.6 4.8-10 10-1.4-5.2-4.8-8.6-10-10 5.2-1.4 8.6-4.8 10-10Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
        </svg>
      );
  }
}
