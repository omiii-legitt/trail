import React from 'react';
import Link from 'next/link';
import type { Trail, Difficulty } from '@/types/trail';

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Moderate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  Hard: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  Expert: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
};

const DIFFICULTY_DOT: Record<Difficulty, string> = {
  Easy: 'bg-green-500',
  Moderate: 'bg-yellow-500',
  Hard: 'bg-orange-500',
  Expert: 'bg-red-500',
};

interface TrailCardProps {
  trail: Trail;
  variant?: 'compact' | 'full';
  selected?: boolean;
  onClick?: () => void;
}

export default function TrailCard({
  trail,
  variant = 'full',
  selected = false,
  onClick,
}: TrailCardProps) {
  const topTags = trail.tags.slice(0, 3);

  if (variant === 'compact') {
    return (
      <div
        onClick={onClick}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
        className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors border ${
          selected
            ? 'bg-green-50 dark:bg-green-950 border-green-500 dark:border-green-600'
            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-600'
        }`}
        aria-current={selected ? 'true' : undefined}
      >
        {/* Difficulty dot */}
        <span
          className={`mt-1 flex-shrink-0 w-3 h-3 rounded-full ${DIFFICULTY_DOT[trail.difficulty]}`}
          aria-label={`${trail.difficulty} difficulty`}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/trails/${trail.slug}`}
              className="font-semibold text-gray-900 dark:text-gray-100 text-sm leading-tight hover:text-green-700 dark:hover:text-green-400 transition-colors truncate"
              onClick={(e) => e.stopPropagation()}
            >
              {trail.name}
            </Link>
            <span
              className={`flex-shrink-0 text-xs font-medium px-1.5 py-0.5 rounded ${DIFFICULTY_COLORS[trail.difficulty]}`}
            >
              {trail.difficulty}
            </span>
          </div>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">
            {trail.region}, {trail.country}
          </p>

          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-600 dark:text-gray-300">
            <span title="Distance">📏 {trail.distanceKm} km</span>
            <span title="Elevation gain">⬆️ {trail.elevationGainM.toLocaleString()} m</span>
            <span title="Duration">🗓 {trail.durationDays}d</span>
          </div>

          {topTags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {topTags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-1.5 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded"
                >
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
      className={`block rounded-xl overflow-hidden border transition-all hover:shadow-lg ${
        selected
          ? 'border-green-500 dark:border-green-600 shadow-md'
          : 'border-gray-200 dark:border-gray-700 hover:border-green-400 dark:hover:border-green-500'
      } bg-white dark:bg-gray-800`}
    >
      {/* Header band */}
      <div className={`h-1.5 ${DIFFICULTY_DOT[trail.difficulty]}`} />

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 leading-tight">
            {trail.name}
          </h3>
          <span
            className={`flex-shrink-0 text-xs font-medium px-2 py-1 rounded-full ${DIFFICULTY_COLORS[trail.difficulty]}`}
          >
            {trail.difficulty}
          </span>
        </div>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          {trail.region}, {trail.country}
        </p>

        <div className="grid grid-cols-3 gap-2 text-sm mb-3">
          <div className="text-center p-1.5 bg-gray-50 dark:bg-gray-700 rounded">
            <div className="font-semibold text-gray-900 dark:text-gray-100">
              {trail.distanceKm} km
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Distance</div>
          </div>
          <div className="text-center p-1.5 bg-gray-50 dark:bg-gray-700 rounded">
            <div className="font-semibold text-gray-900 dark:text-gray-100">
              {trail.elevationGainM.toLocaleString()} m
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Elevation</div>
          </div>
          <div className="text-center p-1.5 bg-gray-50 dark:bg-gray-700 rounded">
            <div className="font-semibold text-gray-900 dark:text-gray-100">
              {trail.durationDays}d
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Duration</div>
          </div>
        </div>

        {topTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {topTags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
