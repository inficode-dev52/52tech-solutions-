import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandLogo';

export function Preloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (typeof window === 'undefined') return false;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem('52tech_preloaded_v3') !== '1';
    } catch {
      return false;
    }
  });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t1 = window.setTimeout(() => setClosing(true), 620);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('52tech_preloaded_v3', '1');
      } catch {
        // ignore
      }
    }, 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setVisible(false)}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas px-6 transition-opacity duration-300 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-xs space-y-5 text-center">
        <div className="flex justify-center">
          <BrandMark size={52} animated className="shadow-md" />
        </div>
        <div className="font-display text-2xl font-bold tracking-tight text-ink">
          52 Tech Solutions
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-full bg-accent animate-preloader-bar" />
        </div>
        <div className="font-mono text-xs tracking-[0.2em] text-zinc-500">
          ENGINEERING TOMORROW.
        </div>
      </div>
    </div>
  );
}
