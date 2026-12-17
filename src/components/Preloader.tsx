import React, { useEffect, useState } from 'react';

export function Preloader() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
      return sessionStorage.getItem('52tech_preloaded') !== '1';
    } catch {
      return false;
    }
  });
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const t1 = window.setTimeout(() => setClosing(true), 820);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('52tech_preloaded', '1');
      } catch {
        // ignore
      }
    }, 1150);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080D] px-6 transition-opacity duration-300 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-xs space-y-5 text-center">
        <div className="font-display text-2xl font-semibold tracking-tight text-[#F4F6FA]">
          52 Tech Solutions
        </div>
        <div className="h-[1px] w-full overflow-hidden bg-slate-800">
          <div className="h-full w-full bg-[#3B82F6] animate-preloader-bar" />
        </div>
        <div className="font-mono text-xs tracking-[0.2em] text-slate-400">
          ENGINEERING TOMORROW.
        </div>
      </div>
    </div>
  );
}
