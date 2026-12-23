import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react';
import { Award, Maximize2 } from 'lucide-react';
import {
  CERTIFICATION_FILTERS,
  certificationsData,
  type CertificationCategory,
  type CertificationItem,
} from '../data/portfolioData';
import {
  buildCertificateSvgDataUrl,
  filterCertifications,
  getCertificationCounts,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface CertificationsSectionProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

const AUTO_SCROLL_SPEED = 0.85;

export function CertificationsSection({
  onSelectCertificate,
}: CertificationsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CertificationCategory>('All');
  const [transitioning, setTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const scrollPosRef = useRef(0);

  const counts = useMemo(() => getCertificationCounts(certificationsData), []);
  const filteredCerts = useMemo(
    () => filterCertifications(certificationsData, activeFilter),
    [activeFilter]
  );

  // Seamless marquee loop when more than 1 item is visible
  const shouldLoop = filteredCerts.length > 1;
  const renderedItems = useMemo(
    () =>
      shouldLoop
        ? [...filteredCerts, ...filteredCerts]
        : filteredCerts,
    [filteredCerts, shouldLoop]
  );

  const handleFilterChange = (category: CertificationCategory) => {
    if (category === activeFilter) {
      return;
    }
    setTransitioning(true);
    window.setTimeout(() => {
      setActiveFilter(category);
      if (viewportRef.current) {
        viewportRef.current.scrollLeft = 0;
        scrollPosRef.current = 0;
      }
      setTransitioning(false);
    }, 140);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || !shouldLoop) {
      return;
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) {
      return;
    }

    let rafId = 0;
    scrollPosRef.current = viewport.scrollLeft;

    const step = () => {
      if (!document.hidden && !pausedRef.current && !draggingRef.current) {
        const halfWidth = viewport.scrollWidth / 2;
        if (halfWidth > 0) {
          scrollPosRef.current += AUTO_SCROLL_SPEED;
          if (scrollPosRef.current >= halfWidth) {
            scrollPosRef.current -= halfWidth;
          }
          viewport.scrollLeft = scrollPosRef.current;
        }
      }
      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [shouldLoop, activeFilter]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = viewportRef.current;
    if (!viewport) {
      return;
    }
    draggingRef.current = true;
    dragMovedRef.current = false;
    setIsDragging(true);
    startXRef.current = event.clientX;
    startScrollLeftRef.current = viewport.scrollLeft;
    scrollPosRef.current = viewport.scrollLeft;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !viewportRef.current) {
      return;
    }
    const deltaX = event.clientX - startXRef.current;
    if (Math.abs(deltaX) > 6) {
      dragMovedRef.current = true;
    }
    const nextScroll = startScrollLeftRef.current - deltaX;
    viewportRef.current.scrollLeft = nextScroll;
    scrollPosRef.current = viewportRef.current.scrollLeft;
  };

  const endDrag = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                <span className="text-[var(--accent-warm)]">05</span>
                <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
                <span>Certifications</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                Verified credentials &amp; programs.
              </h2>
            </div>

            {/* Category Filter Buttons */}
            <div
              role="group"
              aria-label="Filter certifications by category"
              className="flex flex-wrap gap-2"
            >
              {CERTIFICATION_FILTERS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleFilterChange(category)}
                    aria-pressed={isActive}
                    data-testid={`cert-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isActive
                        ? 'btn-accent'
                        : 'tech-pill'
                    }`}
                  >
                    <span>{category}</span>
                    <span className="ml-1.5 opacity-75">({counts[category]})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Single-Row Auto-Scrolling Marquee with Drag-to-Scroll */}
        <div
          ref={viewportRef}
          data-testid="certifications-marquee"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
            endDrag();
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className={`marquee-viewport mt-12 flex gap-7 pb-3 transition-opacity duration-200 ${
            transitioning ? 'opacity-0' : 'opacity-100'
          } ${isDragging ? 'is-dragging' : ''}`}
        >
          {renderedItems.map((cert, idx) => {
            const previewUrl = cert.imageUrl ?? buildCertificateSvgDataUrl(cert);
            const hasImageAsset = Boolean(cert.imageUrl);
            const isDuplicate = shouldLoop && idx >= filteredCerts.length;

            return (
              <article
                key={`${cert.id}-${idx}`}
                role="button"
                tabIndex={isDuplicate ? -1 : 0}
                aria-hidden={isDuplicate || undefined}
                data-testid={isDuplicate ? undefined : `cert-card-${cert.id}`}
                aria-label={`Inspect ${cert.title} certificate`}
                onClick={() => {
                  if (dragMovedRef.current) {
                    dragMovedRef.current = false;
                    return;
                  }
                  onSelectCertificate(cert);
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onSelectCertificate(cert);
                  }
                }}
                className="glass-card group flex w-[320px] shrink-0 cursor-pointer flex-col overflow-clip rounded-2xl sm:w-[376px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                {/* Certificate Graphic Preview */}
                <div
                  className={`relative aspect-[3/2] w-full overflow-hidden border-b border-[var(--divider)] ${
                    hasImageAsset ? 'bg-white' : 'bg-[#09090B]'
                  }`}
                >
                  <img
                    src={previewUrl}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    draggable={false}
                    className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                      hasImageAsset ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                    <Maximize2 className="h-3 w-3" aria-hidden="true" />
                    <span>Preview</span>
                  </span>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {cert.category}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {cert.issued}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {cert.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                      {cert.issuer}
                    </p>
                    <p className="mt-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--divider)] pt-3.5">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="tech-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-3 font-mono text-[11px] text-[var(--text-muted)]">
          Hover or touch to pause · Drag horizontally to browse · Click any credential to inspect or download
        </p>
      </div>
    </section>
  );
}
