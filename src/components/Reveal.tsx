import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const node = containerRef.current;
    if (!node) {
      setVisible(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight + 120) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const cappedDelay = delay > 0 ? Math.min(delay, 90) : 0;

  return (
    <div
      ref={containerRef}
      data-visible={visible ? 'true' : 'false'}
      style={cappedDelay > 0 ? { transitionDelay: `${cappedDelay}ms` } : undefined}
      className={`scroll-trigger ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
