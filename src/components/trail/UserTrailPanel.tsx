'use client';

import React, { useState } from 'react';
import { Heart, CheckCircle2, RefreshCw, TriangleAlert, X } from 'lucide-react';
import StarRating from '@/components/trail/StarRating';
import { useTrailLog } from '@/hooks/useTrailLog';

function ErrorBanner({ message }: { message: string }) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;
  return (
    <div
      role="alert"
      className="flex items-start justify-between gap-3 rounded-lg border border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 px-3 py-2 text-sm text-red-700 dark:text-red-300"
    >
      <span className="flex items-center gap-2">
        <TriangleAlert className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
        {message}
      </span>
      <button
        onClick={() => setDismissed(true)}
        aria-label="Dismiss error"
        className="text-red-500 hover:text-red-700 dark:hover:text-red-400"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}

/**
 * "Your trail" panel: save, completion + date, and star rating. All state
 * comes from useTrailLog (saved_trails + trail_logs, keyed by trail slug).
 */
export default function UserTrailFeatures({ trail }: { trail: { slug: string } }) {
  const {
    saved,
    completed,
    completedOn,
    rating,
    loading,
    timedOut,
    loadError,
    saveError,
    completedError,
    ratingError,
    toggleSave,
    toggleCompleted,
    setRating,
    retryLoad,
  } = useTrailLog(trail.slug);

  const today = new Date().toISOString().split('T')[0];

  if (loading && !timedOut) {
    return (
      <div className="animate-pulse space-y-3" aria-busy="true" aria-label="Loading your trail data">
        <div className="h-11 bg-gray-200 dark:bg-gray-700 rounded-lg w-44" />
        <div className="h-11 bg-gray-200 dark:bg-gray-700 rounded-lg w-56" />
        <div className="h-11 bg-gray-200 dark:bg-gray-700 rounded-lg w-64" />
      </div>
    );
  }

  if (timedOut || loadError) {
    return (
      <div className="rounded-xl border border-red-200 dark:border-red-800 p-4 text-sm text-red-700 dark:text-red-400">
        {loadError ?? 'Could not load your trail data.'}
        <button
          onClick={retryLoad}
          className="ml-3 inline-flex items-center gap-1 underline hover:no-underline"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Save + completed + completion date */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => {
            void toggleSave();
          }}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved trails' : 'Save this trail'}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            saved
              ? 'bg-red-50 dark:bg-red-950 border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900'
              : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-red-400 dark:hover:border-red-500'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={saved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          {saved ? 'Saved' : 'Save trail'}
        </button>

        <button
          onClick={() => {
            void toggleCompleted();
          }}
          aria-pressed={completed}
          aria-label={completed ? 'Unmark as completed' : 'Mark as completed'}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
            completed
              ? 'bg-green-50 dark:bg-green-950 border-green-400 dark:border-green-700 text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-green-900'
              : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-green-400 dark:hover:border-green-500'
          }`}
        >
          <CheckCircle2
            className="w-4 h-4"
            fill={completed ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          {completed ? 'Completed' : 'Mark completed'}
        </button>

        {completed && (
          <input
            type="date"
            value={completedOn || today}
            max={today}
            onChange={(e) => {
              void toggleCompleted(e.target.value);
            }}
            aria-label="Completion date"
            className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        )}
      </div>

      {/* Rating */}
      <div>
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your rating</p>
        <StarRating
          value={rating}
          onChange={(n) => {
            void setRating(n);
          }}
        />
        <p className="text-xs text-gray-400 mt-1">
          Click a star to rate this trail; click the same star again to clear it.
        </p>
      </div>

      {/* Action errors (dismissible) */}
      {(saveError || completedError || ratingError) && (
        <div className="space-y-2">
          {saveError && <ErrorBanner message={saveError} />}
          {completedError && <ErrorBanner message={completedError} />}
          {ratingError && <ErrorBanner message={ratingError} />}
        </div>
      )}
    </div>
  );
}
