import React from 'react';
import Link from 'next/link';
import { Ruler, TrendingUp, Clock, MapPin } from 'lucide-react';
import type { Trail, Difficulty } from '@/types/trail';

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
        {/* Difficulty dot */}
        <span className={`mt-1.5 flex-shrink-0 w-2.5 h-2.5 rounded-full ${DIFFICULTY_DOT[trail.difficulty]}`}
          aria-label={`${trail.difficulty} difficulty`} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <Link
              href={`/trails/${trail.slug}`}
              className="font-semibold text-[var(--card-fg)] text-sm leading-tight hover:text-forest-600 dark:hover:text-forest-400 transition-colors truncate"
              onClick={e => e.stopPropagation()}
            >
              {trail.name}
            </Link>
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
      {/* Top colour bar */}
      <div className={`h-1 ${DIFFICULTY_BAR[trail.difficulty]}`} />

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
