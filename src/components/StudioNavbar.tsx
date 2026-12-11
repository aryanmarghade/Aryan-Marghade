import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import {
  NAV_ITEMS,
  type NavSectionId,
} from '../data/portfolioData';
import type { ThemeMode } from '../utils/portfolioLogic';

interface StudioNavbarProps {
  activeSection: NavSectionId | null;
  theme: ThemeMode;
  assembling?: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onNavigateSection: (id: NavSectionId) => void;
  onReturnToSplash?: () => void;
}

export function StudioNavbar({
  activeSection,
  theme,
  assembling = false,
  onToggleTheme,
  onOpenResume,
  onNavigateSection,
  onReturnToSplash,
}: StudioNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header
      data-print-hide="true"
      className={`site-header fixed inset-x-0 top-0 z-40 flex items-center ${
        scrolled ? 'scrolled' : ''
      } ${assembling ? 'bp-navbar-enter' : ''}`}
    >
      {/* Transient blueprint emerald bottom border trace */}
      {assembling && (
        <span
          aria-hidden="true"
          data-testid="blueprint-navbar-border"
          className="bp-navbar-border-trace pointer-events-none absolute inset-x-0 -bottom-[1px] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, transparent 4%, var(--accent) 30%, var(--accent) 70%, transparent 96%)',
            boxShadow: '0 0 16px var(--accent-glow)',
          }}
        />
      )}
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          data-testid="navbar-brand-link"
          aria-label="AM — Return to starting splash screen"
          title="Return to starting splash screen"
          onClick={(event) => {
            event.preventDefault();
            setMobileMenuOpen(false);
            if (onReturnToSplash) {
              onReturnToSplash();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] font-display text-xs font-extrabold tracking-[0.06em] text-[var(--accent)] shadow-[0_0_18px_var(--accent-glow)] select-none transition-all duration-200 hover:scale-105 hover:border-[var(--accent)] hover:shadow-[0_0_24px_var(--accent-glow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:h-10 sm:w-10 sm:text-[13px]"
        >
          <span>AM</span>
        </a>

        {/* Desktop Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`nav-underline shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            data-testid="navbar-resume-btn"
            className="btn-surface hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Resume Preview</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="navbar-theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="btn-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[var(--accent-warm)]" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            )}
          </button>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            data-testid="mobile-menu-toggle"
            className="btn-surface inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full lg:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          data-testid="mobile-nav-drawer"
          className="fixed inset-x-0 top-[76px] z-40 border-b border-[var(--divider)] bg-[var(--bg-header-mobile)] px-5 py-5 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--divider)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="font-mono text-[10px] text-[var(--accent)]">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-[var(--divider)]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="btn-accent flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume Preview</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
