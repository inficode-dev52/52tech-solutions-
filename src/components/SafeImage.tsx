import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
  fallbackLabel = '52 Tech Solutions',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0D1526] via-[#0B101B] to-[#06080D] border border-slate-800/80 ${aspectClass} ${className}`}
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-60" />
        <Layers className="relative z-10 h-7 w-7 text-slate-500 mb-2" aria-hidden="true" />
        <span className="relative z-10 text-xs font-medium tracking-wide text-slate-400">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0D111A] ${aspectClass}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
