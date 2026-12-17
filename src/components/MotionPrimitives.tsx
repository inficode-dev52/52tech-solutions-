import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-accent origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'mask' | 'line';

export function Reveal({
  children,
  className = '',
  variant = 'up',
  delayMs = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 36px 0px' }
    );
    observer.observe(el);

    const fallbackTimer = window.setTimeout(() => setVisible(true), 850);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const baseClass =
    variant === 'left'
      ? 'reveal-left'
      : variant === 'right'
        ? 'reveal-right'
        : variant === 'scale'
          ? 'reveal-scale'
          : variant === 'mask'
            ? 'reveal-mask'
            : variant === 'line'
              ? 'reveal-line'
              : 'reveal-base';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 4,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rotY = (px * maxTilt * 2).toFixed(2);
    const rotX = (-py * maxTilt * 2).toFixed(2);
    setTransform(`perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-3px)`);
  };

  const handlePointerLeave = () => {
    setTransform('');
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={transform ? { transform } : undefined}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function ParallaxLayer({
  children,
  speed = 0.08,
  className = '',
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      if (!ref.current) return;
      const y = Math.min(80, Math.max(-80, window.scrollY * speed));
      ref.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

export function PageTransition({
  children,
  variant = 'fade',
}: {
  children: React.ReactNode;
  variant?: 'fade' | 'slide' | 'scale';
}) {
  const animClass =
    variant === 'slide'
      ? 'animate-page-slide'
      : variant === 'scale'
        ? 'animate-page-scale'
        : 'animate-page-fade';

  return <div className={animClass}>{children}</div>;
}

export function DesktopCursorEffect() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let currX = -100;
    let currY = -100;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.18;
      currY += (targetY - currY) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${currX - 14}px, ${currY - 14}px, 0)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 hidden h-7 w-7 rounded-full border border-accent/40 lg:block"
    />
  );
}

export function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className="btn-premium fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-canvas/95 text-ink shadow-md backdrop-blur hover:border-accent hover:text-accent"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

/**
 * Feeds the pointer position to every `.card-interactive` so its copper spotlight
 * follows the cursor. Pure visual layer: no state, no re-renders.
 */
export function CardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest?.('.card-interactive') as HTMLElement | null;
      if (!target) return;
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        target.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);
  return null;
}
