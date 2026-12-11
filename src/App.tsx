import { useCallback, useEffect, useState } from 'react';
import {
  NAV_ITEMS,
  PROFILE,
  projectsData,
  type CertificationItem,
  type NavSectionId,
  type ProjectItem,
} from './data/portfolioData';
import {
  resolveInitialTheme,
  THEME_STORAGE_KEY,
  toggleThemeMode,
  type ThemeMode,
} from './utils/portfolioLogic';
import { AuroraBackground } from './components/AuroraBackground';
import { IntroSplash } from './components/IntroSplash';
import { TerminalBootSplash } from './components/TerminalBootSplash';
import { StudioNavbar } from './components/StudioNavbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { SkillsDirectory } from './components/SkillsDirectory';
import { CertificationsSection } from './components/CertificationsSection';
import { CertificateLightboxModal } from './components/CertificateLightboxModal';
import {
  achievementsData,
  type AchievementItem,
} from './data/achievementsData';
import { EventsSection } from './components/EventsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AchievementDetailModal } from './components/AchievementDetailModal';
import { ContactDock } from './components/ContactDock';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { Toast } from './components/Toast';

function readStoredTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'dark';
  }
  try {
    return resolveInitialTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'dark';
  }
}

function shouldBypassSplash(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}

type SplashStage = 'intro' | 'booting' | 'portfolio';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(readStoredTheme);
  const [splashStage, setSplashStage] = useState<SplashStage>(() =>
    shouldBypassSplash() ? 'portfolio' : 'intro'
  );
  const [splashExiting, setSplashExiting] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSectionId | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  // Sync theme to <html data-theme="..."> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in sandboxed contexts
    }
  }, [theme]);

  // Auto-dismiss Toast
  useEffect(() => {
    if (!toastMessage) {
      return;
    }
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  // Lock body scroll while either Intro Splash or Terminal Boot Splash is active
  useEffect(() => {
    const locked = splashStage !== 'portfolio';
    document.body.classList.toggle('no-scroll', locked);
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [splashStage]);

  // Global Cmd/Ctrl + K Command Palette shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (splashStage === 'portfolio') {
          setPaletteOpen((open) => !open);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [splashStage]);

  // Scroll-Spy for Sticky Header across all active sections
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const updateActive = () => {
      const scrollY = window.scrollY;
      if (scrollY < 160) {
        setActiveSection(null);
        return;
      }

      const probeY = scrollY + 180;
      let current: NavSectionId | null = null;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => toggleThemeMode(prev));
  }, []);

  const handleNavigateSection = useCallback((id: NavSectionId) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleReturnToSplash = useCallback(() => {
    setSelectedProject(null);
    setSelectedCert(null);
    setSelectedAchievement(null);
    setResumeOpen(false);
    setPaletteOpen(false);
    setSplashExiting(false);
    setSplashStage('intro');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectProjectById = useCallback((id: string) => {
    const found = projectsData.find((p) => p.id === id) ?? null;
    setSelectedProject(found);
  }, []);

  const handleSelectAchievementById = useCallback((id: string) => {
    const found = achievementsData.find((item) => item.id === id) ?? null;
    setSelectedAchievement(found);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      notify(`Copied ${PROFILE.email} to clipboard.`);
    } catch {
      notify(`Direct email: ${PROFILE.email}`);
    }
  }, [notify]);

  const contentRevealed =
    splashStage === 'portfolio' ||
    (splashStage === 'booting' && splashExiting);
  const isTransitioning = splashStage === 'booting' && splashExiting;

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Pure CSS Aurora Mesh + 24px Micro-Dot Matrix + Film-Grain Background */}
      <AuroraBackground theme={theme} />

      {/* Splash 1: Kinetic Systems Typographic Intro Curtain */}
      <IntroSplash
        visible={splashStage === 'intro'}
        theme={theme}
        handoffToBoot
        onToggleTheme={handleToggleTheme}
        onEnter={() => {
          setSplashStage('booting');
        }}
      />

      {/* Splash 2: 4-Second Welcome & Terminal Boot Sequence -> Live Blueprint Assembly */}
      <TerminalBootSplash
        visible={splashStage === 'booting'}
        theme={theme}
        onBeginExit={() => setSplashExiting(true)}
        onComplete={() => {
          setSplashStage('portfolio');
          setSplashExiting(false);
        }}
      />

      {/* Sticky Frosted Navigation Header (slides down from top & traces emerald border during assembly) */}
      <div
        className={!contentRevealed ? 'invisible pointer-events-none opacity-0' : ''}
        aria-hidden={!contentRevealed || undefined}
      >
        <StudioNavbar
          activeSection={activeSection}
          theme={theme}
          assembling={isTransitioning}
          onToggleTheme={handleToggleTheme}
          onOpenResume={() => setResumeOpen(true)}
          onNavigateSection={handleNavigateSection}
          onReturnToSplash={handleReturnToSplash}
        />
      </div>

      {/* Main Portfolio Content (blueprint wireframe sketch-in & component cascade) */}
      <main
        className={`relative z-10 ${
          !contentRevealed
            ? 'invisible pointer-events-none opacity-0 select-none'
            : 'opacity-100'
        }`}
        aria-hidden={!contentRevealed || undefined}
      >
        <HeroSection
          entering={isTransitioning}
          onViewWork={() => handleNavigateSection('projects')}
          onOpenResume={() => setResumeOpen(true)}
        />

        <AboutSection />

        <ExperienceSection />

        <ProjectsShowcase onSelectProject={setSelectedProject} />

        <SkillsDirectory />

        <CertificationsSection onSelectCertificate={setSelectedCert} />

        <EventsSection />

        <AchievementsSection onSelectAchievement={setSelectedAchievement} />

        <ContactDock onNotify={notify} />
      </main>

      {/* Native <dialog> Case Study Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProjectById={handleSelectProjectById}
      />

      {/* Native <dialog> Certificate Lightbox Modal */}
      <CertificateLightboxModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

      {/* Native <dialog> Verified Achievement Detail Modal */}
      <AchievementDetailModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
        onSelectAchievementById={handleSelectAchievementById}
      />

      {/* Resume Print/Preview Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Optional Cmd/Ctrl + K Quick Jump Palette */}
      <CommandPalette
        open={paletteOpen}
        theme={theme}
        onClose={() => setPaletteOpen(false)}
        onNavigateSection={handleNavigateSection}
        onOpenProject={setSelectedProject}
        onOpenAchievement={setSelectedAchievement}
        onOpenResume={() => setResumeOpen(true)}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
