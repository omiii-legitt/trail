'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Ruler, TrendingUp, Clock, MapPin } from 'lucide-react';
import type { Trail, Difficulty } from '@/types/trail';
import MountainIllustration from '@/components/trail/MountainIllustration';

// Gradient data URI placeholder (forest green, matches app theme).
// Pre-encoded so no Buffer (Node-only) is needed in the browser bundle.
// SVG: <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8" fill="#143d22"/></svg>
const BLUR_PLACEHOLDER =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMxNDNkMjIiLz48L3N2Zz4=';

const DIFFICULTY_BADGE: Record<Difficulty, string> = {
  Easy:     'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
  Moderate: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  Hard:     'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  Expert:   'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
};

const DIFFICULTY_DOT: Record<Difficulty, string> = {
  Easy:     'bg-green-500',
  Moderate: 'bg-amber-500',
  Hard:     'bg-orange-500',
  Expert:   'bg-red-500',
};

const DIFFICULTY_BAR: Record<Difficulty, string> = {
  Easy:     'bg-green-400',
  Moderate: 'bg-amber-400',
  Hard:     'bg-orange-400',
  Expert:   'bg-red-400',
};

interface TrailCardProps {
  trail: Trail;
  variant?: 'compact' | 'full';
  selected?: boolean;
  onClick?: () => void;
}

export default function TrailCard({ trail, variant = 'full', selected = false, onClick }: TrailCardProps) {
  const topTags = trail.tags.slice(0, 3);
  // imageThumbUrl is now a local /trail-photos/<slug>-thumb.webp; fall back to imageUrl
  // Only use photo if image is approved
  const rawThumb = trail.imageThumbUrl ?? trail.imageUrl;
  const thumbSrc = trail.imageApproved === true ? rawThumb : undefined;
  const [thumbFailed, setThumbFailed] = useState(false);

  if (variant === 'compact') {
    return (
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
        className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
          selected
            ? 'bg-[var(--sidebar)] border-forest-500 ring-2 ring-forest-500/30'
            : 'bg-[var(--card)] border-[var(--border)] hover:border-forest-400 hover:shadow-sm'
        }`}
        aria-current={selected ? 'true' : undefined}
      >
        {/* 48×48 thumbnail or difficulty dot */}
        {thumbSrc && !thumbFailed ? (
          <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden relative mt-0.5">
            <Image
              src={thumbSrc}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
              loading="lazy"
              aria-hidden="true"
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDER}
              onError={() => setThumbFailed(true)}
            />
          </div>
        ) : (
          <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden mt-0.5">
            <MountainIllustration difficulty={trail.difficulty} ariaLabel="" />
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className={`flex-shrink-0 w-2 h-2 rounded-full ${DIFFICULTY_DOT[trail.difficulty]}`} aria-label={`${trail.difficulty}`} />
              <Link
                href={`/trails/${trail.slug}`}
                className="font-semibold text-[var(--card-fg)] text-sm leading-tight hover:text-forest-600 dark:hover:text-forest-400 transition-colors truncate"
                onClick={e => e.stopPropagation()}
              >
                {trail.name}
              </Link>
            </div>
            <span className={`flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${DIFFICULTY_BADGE[trail.difficulty]}`}>
              {trail.difficulty}
            </span>
          </div>

          <p className="text-xs text-[var(--muted)] mt-0.5 truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 inline flex-shrink-0" />
            {trail.region}, {trail.country}
          </p>

          <div className="flex items-center gap-3 mt-2 text-xs text-[var(--muted)]">
            <span className="flex items-center gap-1">
              <Ruler className="w-3 h-3" />
              {trail.distanceKm} km
            </span>
            <span className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {trail.elevationGainM.toLocaleString()} m
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {trail.durationDays}d
            </span>
          </div>

          {topTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {topTags.map(tag => (
                <span key={tag} className="text-xs px-2 py-0.5 bg-[var(--border)] text-[var(--muted)] rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // full / grid variant
  return (
    <Link
      href={`/trails/${trail.slug}`}
      className={`block rounded-xl overflow-hidden border transition-all hover:shadow-md ${
        selected
          ? 'border-forest-500 shadow-sm ring-2 ring-forest-500/30'
          : 'border-[var(--border)] hover:border-forest-400'
      } bg-[var(--card)]`}
    >
      {/* Card thumbnail — 160px tall, lazy-loaded. Falls back to SVG illustration. */}
      <div className="relative h-32 w-full overflow-hidden">
        {thumbSrc && !thumbFailed ? (
          <Image
            src={thumbSrc}
            alt={trail.name}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover"
            loading="lazy"
            priority={false}
            placeholder="blur"
            blurDataURL={BLUR_PLACEHOLDER}
            onError={() => setThumbFailed(true)}
          />
        ) : (
          <MountainIllustration difficulty={trail.difficulty} ariaLabel={`Mountain landscape for ${trail.name}`} />
        )}
        {/* Difficulty bar on top of image */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 ${DIFFICULTY_BAR[trail.difficulty]}`} />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-[var(--card-fg)] leading-snug">{trail.name}</h3>
          <span className={`flex-shrink-0 text-xs font-medium px-2.5 py-1 rounded-full ${DIFFICULTY_BADGE[trail.difficulty]}`}>
            {trail.difficulty}
          </span>
        </div>

        <p className="text-sm text-[var(--muted)] mb-3 flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          {trail.region}, {trail.country}
        </p>

        {trail.heroFact && (
          <p className="text-xs text-[var(--muted)] mb-3 line-clamp-2">
            {trail.heroFact}
          </p>
        )}

        <div className="flex items-center gap-4 text-sm text-[var(--muted)] mb-3">
          <span className="flex items-center gap-1.5">
            <Ruler className="w-4 h-4 text-forest-500" />
            <span className="font-medium text-[var(--card-fg)]">{trail.distanceKm}</span> km
          </span>
          <span className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-forest-500" />
            <span className="font-medium text-[var(--card-fg)]">{trail.elevationGainM.toLocaleString()}</span> m
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-forest-500" />
            <span className="font-medium text-[var(--card-fg)]">{trail.durationDays}</span>d
          </span>
        </div>

        {topTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {topTags.map(tag => (
              <span key={tag} className="text-xs px-2 py-0.5 bg-[var(--border)] text-[var(--muted)] rounded-full">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
