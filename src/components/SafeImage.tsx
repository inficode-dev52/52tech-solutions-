import React, { useState } from 'react';
import { BrandMark } from './BrandLogo';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

/** Small deterministic hash so every card gets its own light angle, never a random flicker. */
function hashOf(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h * 31 + text.charCodeAt(i)) >>> 0;
  }
  return h;
}

/**
 * Shows the real image when one is published. With no image (or a broken link)
 * it renders a machined graphite cover with a copper light, so cards never look empty.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
  fallbackLabel = '52 Tech Solutions',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || failed) {
    const h = hashOf(alt);
    const x = 18 + (h % 64);
    const y = 8 + ((h >> 3) % 46);
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-surface ${aspectClass} ${className}`}
        style={{
          backgroundImage: `radial-gradient(75% 85% at ${x}% ${y}%, rgba(255,122,47,0.24), transparent 62%), linear-gradient(180deg, #181a1f, #101216)`,
        }}
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-80" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent"
        />
        <BrandMark size={40} className="relative z-10 mb-3 shadow-lg shadow-black/50" />
        <span className="relative z-10 text-xs font-medium tracking-wide text-zinc-600">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${aspectClass}`}>
      {!loaded && <div aria-hidden="true" className="skeleton-shimmer absolute inset-0 z-10" />}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
