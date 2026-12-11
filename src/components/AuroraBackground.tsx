import type { ThemeMode } from '../utils/portfolioLogic';

interface AuroraBackgroundProps {
  theme: ThemeMode;
}

/**
 * Pure CSS Aurora Mesh + 24px Micro-Dot Matrix + 2% Film-Grain Overlay.
 * Zero JavaScript animation loops or <canvas> overhead.
 */
export function AuroraBackground({ theme }: AuroraBackgroundProps) {
  const isDark = theme === 'dark';

  return (
    <div
      aria-hidden="true"
      data-testid="aurora-background"
      data-print-hide="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layered Soft-Drifting Aurora Mesh Gradients */}
      <div
        className="aurora-blob-a absolute -top-[18%] -left-[12%] h-[64vh] w-[58vw] rounded-full blur-[120px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.14), rgba(15, 118, 110, 0.08) 45%, transparent 72%)'
            : 'radial-gradient(circle at 40% 40%, rgba(5, 150, 105, 0.12), rgba(13, 148, 136, 0.06) 45%, transparent 72%)',
        }}
      />

      <div
        className="aurora-blob-b absolute top-[12%] -right-[14%] h-[62vh] w-[54vw] rounded-full blur-[130px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 55% 45%, rgba(245, 158, 11, 0.11), rgba(99, 102, 241, 0.09) 46%, transparent 74%)'
            : 'radial-gradient(circle at 55% 45%, rgba(217, 119, 6, 0.09), rgba(99, 102, 241, 0.06) 46%, transparent 74%)',
        }}
      />

      <div
        className="aurora-blob-c absolute -bottom-[22%] left-[20%] h-[58vh] w-[62vw] rounded-full blur-[140px] transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 50%, rgba(51, 65, 85, 0.28), rgba(16, 185, 129, 0.07) 48%, transparent 75%)'
            : 'radial-gradient(circle at 50% 50%, rgba(148, 163, 184, 0.16), rgba(5, 150, 105, 0.05) 48%, transparent 75%)',
        }}
      />

      {/* Subtle 24px Micro-Dot Matrix */}
      <div className="aurora-dot-matrix absolute inset-0" />

      {/* Faint ~2% Film-Grain Texture Overlay */}
      <div className="aurora-film-grain absolute inset-0" />
    </div>
  );
}
