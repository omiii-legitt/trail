import React from 'react';
import type { Difficulty } from '@/types/trail';

// Difficulty-tinted color palettes for the layered SVG illustration
const PALETTES: Record<Difficulty, { sky: string; far: string; mid: string; near: string; snow: string; sun: string }> = {
  Easy:     { sky: '#bbf7d0', far: '#86efac', mid: '#4ade80', near: '#16a34a', snow: '#f0fdf4', sun: '#fef9c3' },
  Moderate: { sky: '#fef9c3', far: '#fde047', mid: '#d97706', near: '#92400e', snow: '#fefce8', sun: '#fbbf24' },
  Hard:     { sky: '#ffedd5', far: '#fb923c', mid: '#c2410c', near: '#7c2d12', snow: '#fff7ed', sun: '#f97316' },
  Expert:   { sky: '#fee2e2', far: '#f87171', mid: '#dc2626', near: '#7f1d1d', snow: '#fef2f2', sun: '#ef4444' },
};

interface Props {
  difficulty: Difficulty;
  className?: string;
  ariaLabel?: string;
}

export default function MountainIllustration({ difficulty, className = '', ariaLabel }: Props) {
  const p = PALETTES[difficulty];
  const label = ariaLabel ?? `Mountain landscape illustration for a ${difficulty} trail`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 500"
      className={`w-full h-full ${className}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Sky */}
      <defs>
        <linearGradient id={`sky-${difficulty}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.sky} />
          <stop offset="100%" stopColor={p.far} stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill={`url(#sky-${difficulty})`} />

      {/* Sun / moon */}
      <circle cx="980" cy="80" r="48" fill={p.sun} opacity="0.9" />
      <circle cx="980" cy="80" r="60" fill={p.sun} opacity="0.25" />

      {/* Far ridge */}
      <polygon
        points="0,350 150,200 300,280 420,160 560,250 680,180 800,230 920,140 1050,200 1200,170 1200,500 0,500"
        fill={p.far} opacity="0.5"
      />

      {/* Mid ridge */}
      <polygon
        points="0,400 100,310 220,350 350,250 480,320 600,220 720,290 840,210 960,270 1080,230 1200,280 1200,500 0,500"
        fill={p.mid} opacity="0.7"
      />

      {/* Snow cap on the central peak */}
      <polygon
        points="560,120 600,220 640,120 620,100 600,90 580,100"
        fill={p.snow} opacity="0.95"
      />

      {/* Near ridge / foreground */}
      <polygon
        points="0,440 160,380 300,420 450,360 600,400 750,350 900,390 1050,360 1200,400 1200,500 0,500"
        fill={p.near} opacity="0.9"
      />

      {/* Trees silhouette */}
      {[80, 160, 240, 920, 1000, 1080].map((x) => (
        <polygon key={x}
          points={`${x},460 ${x + 20},420 ${x + 40},460`}
          fill={p.near} opacity="0.95"
        />
      ))}
    </svg>
  );
}
