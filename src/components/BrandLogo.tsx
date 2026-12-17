import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function BrandMark({ size = 34, className = '', animated = false }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="bm-tile" x1="0" y1="0" x2="0" y2="64" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2a2d35" />
          <stop offset="1" stopColor="#15161a" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#bm-tile)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="12"
        stroke="#E2E8F0"
        strokeOpacity="0.3"
        strokeWidth="1.5"
      />
      {/* Geometric 5 (Silver-White) */}
      <path
        d="M13 17H31V23H19.5V28.5H27C30.3137 28.5 33 31.1863 33 34.5V41C33 44.3137 30.3137 47 27 47H13V41H26.5V34.5H13V17Z"
        fill="#F8FAFC"
        className={animated ? 'animate-logo-part-left' : undefined}
      />
      {/* Geometric 2 (Orange Accent) */}
      <path
        d="M36 22C36 19.2386 38.2386 17 41 17H47C49.7614 17 52 19.2386 52 22V27.5C52 30.08 50.36 32.38 47.92 33.24L41.5 35.5V41H52V47H35.5V31.5L45.5 27.9V23H36V22Z"
        fill="#EA580C"
        className={animated ? 'animate-logo-part-right' : undefined}
      />
      <rect x="46" y="10" width="6" height="2.5" rx="1.25" fill="#94A3B8" />
    </svg>
  );
}
