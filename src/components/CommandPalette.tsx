import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  NAV_ITEMS,
  PROFILE,
  projectsData,
  type NavSectionId,
  type ProjectItem,
} from '../data/portfolioData';
import {
  achievementsData,
  type AchievementItem,
} from '../data/achievementsData';
import {
  filterCommandItems,
  type CommandItem,
  type ThemeMode,
} from '../utils/portfolioLogic';

interface CommandPaletteProps {
  open: boolean;
  theme: ThemeMode;
  onClose: () => void;
  onNavigateSection: (id: NavSectionId) => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenAchievement: (achievement: AchievementItem) => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

interface ExecutableCommand extends CommandItem {
  execute: () => void;
  externalHref?: string;
}

export function CommandPalette({
  open,
  theme,
  onClose,
  onNavigateSection,
  onOpenProject,
  onOpenAchievement,
  onOpenResume,
  onToggleTheme,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<ExecutableCommand[]>(() => {
    const navCommands: ExecutableCommand[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: `Jump to ${item.label}`,
      group: 'Navigation',
      subtitle:
        item.id === 'achievements'
          ? `Section ${item.number} · Certifications, Hackathons & Events`
          : `Section ${item.number}`,
      keywords:
        item.id === 'achievements'
          ? [
              item.label,
              item.id,
              item.number,
              'certifications',
              'hackathons',
              'events',
              'workshops',
              'linkedin',
            ]
          : [item.label, item.id, item.number],
      execute: () => onNavigateSection(item.id),
    }));

    const projectCommands: ExecutableCommand[] = projectsData.map((project) => ({
      id: `proj-${project.id}`,
      label: `${project.number} · ${project.title}`,
      group: 'Projects',
      subtitle: project.tagline,
      keywords: [project.title, project.tagline, ...project.techStack],
      execute: () => onOpenProject(project),
    }));

    const achievementCommands: ExecutableCommand[] = achievementsData.map(
      (item) => ({
        id: `ach-${item.id}`,
        label: item.title,
        group: 'Achievements',
        subtitle: `${item.category} · ${item.issuer} · ${item.date}`,
        keywords: [
          item.title,
          item.category,
          item.issuer,
          item.role ?? '',
          item.credentialCode ?? '',
          item.date,
          item.linkLabel,
          ...item.tags,
        ],
        execute: () => onOpenAchievement(item),
      })
    );

    const actionCommands: ExecutableCommand[] = [
      {
        id: 'action-resume',
        label: 'Open Resume Preview',
        group: 'Quick Actions',
        subtitle: 'Print / Save PDF',
        keywords: ['resume', 'cv', 'pdf', 'download'],
        execute: onOpenResume,
      },
      {
        id: 'action-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        group: 'Quick Actions',
        subtitle: `Current: ${theme}`,
        keywords: ['theme', 'dark', 'light', 'mode'],
        execute: onToggleTheme,
      },
      {
        id: 'action-copy-email',
        label: 'Copy Direct Email',
        group: 'Quick Actions',
        subtitle: PROFILE.email,
        keywords: ['email', 'contact', 'copy', 'gmail'],
        execute: onCopyEmail,
      },
    ];

    return [
      ...navCommands,
      ...projectCommands,
      ...achievementCommands,
      ...actionCommands,
    ];
  }, [
    theme,
    onNavigateSection,
    onOpenProject,
    onOpenAchievement,
    onOpenResume,
    onToggleTheme,
    onCopyEmail,
  ]);

  const filtered = useMemo(
    () => filterCommandItems(commands, query),
    [commands, query]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((idx) =>
          filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].execute();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      data-print-hide="true"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--bg-overlay)] px-4 pt-[12vh] backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-[580px] overflow-clip rounded-2xl border border-[var(--accent-border)] bg-[var(--bg-surface-solid)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--divider)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to section, project, or action..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    item.execute();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover-subtle)]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.group === 'Navigation' ? (
                      <Hash className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : item.group === 'Projects' ? (
                      <FolderGit2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : item.group === 'Achievements' ? (
                      <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : item.id === 'action-theme' ? (
                      theme === 'dark' ? (
                        <Sun className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <Moon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )
                    ) : item.id === 'action-copy-email' ? (
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      {item.subtitle && (
                        <p className="truncate font-mono text-[11px] text-[var(--text-muted)]">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
