import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Calendar, Sparkles, Trophy } from 'lucide-react';
import { eventMarqueeItems, eventsData } from '../data/portfolioData';
import { Reveal } from './Reveal';

const MINI_MARQUEE_SPEED = 0.72;

export function EventsSection() {
  const [isDragging, setIsDragging] = useState(false);

  const marqueeRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const scrollPosRef = useRef(0);

  const loopedMiniCards = [...eventMarqueeItems, ...eventMarqueeItems];

  useEffect(() => {
    const viewport = marqueeRef.current;
    if (!viewport) {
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
          scrollPosRef.current += MINI_MARQUEE_SPEED;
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
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const viewport = marqueeRef.current;
    if (!viewport) {
      return;
    }
    draggingRef.current = true;
    setIsDragging(true);
    startXRef.current = event.clientX;
    startScrollLeftRef.current = viewport.scrollLeft;
    scrollPosRef.current = viewport.scrollLeft;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !marqueeRef.current) {
      return;
    }
    const deltaX = event.clientX - startXRef.current;
    marqueeRef.current.scrollLeft = startScrollLeftRef.current - deltaX;
    scrollPosRef.current = marqueeRef.current.scrollLeft;
  };

  const endDrag = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      id="events"
      className="relative scroll-mt-24 border-t border-[var(--divider)] py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
            <span className="text-[var(--accent-warm)]">06</span>
            <span className="h-px w-8 bg-[var(--accent-border)]" aria-hidden="true" />
            <span>Hackathons &amp; Tech Events</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
            Competitions, sprints &amp; live builds.
          </h2>
        </Reveal>

        {/* Alternating Horizontal Feature Cards */}
        <div className="mt-12 space-y-7">
          {eventsData.map((eventItem, index) => {
            const mediaOnRight = index % 2 === 1;

            return (
              <Reveal key={eventItem.id} delay={index * 30}>
                <article
                  data-testid={`event-card-${eventItem.id}`}
                  className="glass-card grid grid-cols-1 overflow-clip rounded-2xl lg:grid-cols-12"
                >
                  {/* Event Visual */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-media)] lg:col-span-5 lg:aspect-auto lg:min-h-[268px] ${
                      mediaOnRight ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <img
                      src={eventItem.image}
                      alt={eventItem.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="rounded-md border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300 backdrop-blur-md">
                        {eventItem.number}
                      </span>
                      <span className="rounded-full border border-emerald-400/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase backdrop-blur-md">
                        {eventItem.type}
                      </span>
                    </div>
                  </div>

                  {/* Event Details */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-7 lg:col-span-7 ${
                      mediaOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                          <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{eventItem.organization}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{eventItem.year}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                        {eventItem.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                        {eventItem.role}
                      </p>

                      <p className="mt-3.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                        {eventItem.description}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {eventItem.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] leading-relaxed"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--divider)] pt-4">
                      {eventItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="tech-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Seamless Infinite-Loop Mini-Card Marquee Below */}
        <div className="mt-10">
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] uppercase tracking-wider">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Event Highlights Stream</span>
            </span>
            <span>Hover to pause · Drag to scroll</span>
          </div>

          <div
            ref={marqueeRef}
            data-testid="events-mini-marquee"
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
            className={`marquee-viewport flex gap-4 py-1 ${
              isDragging ? 'is-dragging' : ''
            }`}
          >
            {loopedMiniCards.map((card, idx) => (
              <div
                key={`${card.id}-${idx}`}
                aria-hidden={idx >= eventMarqueeItems.length || undefined}
                className="glass-card flex w-[250px] shrink-0 flex-col justify-between rounded-xl px-4 py-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent)] uppercase">
                    {card.tag}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {card.year}
                  </span>
                </div>
                <p className="mt-2 font-display text-sm font-bold text-[var(--text-primary)]">
                  {card.label}
                </p>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
