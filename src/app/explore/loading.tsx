import React from 'react';

function SkeletonCard() {
  return (
    <div className="animate-pulse flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <span className="mt-1 flex-shrink-0 w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        <div className="flex gap-3">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-10" />
        </div>
      </div>
    </div>
  );
}

export default function ExploreLoading() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* Header skeleton */}
      <div className="flex-shrink-0 h-14 flex items-center gap-3 px-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="animate-pulse h-6 w-36 bg-gray-300 dark:bg-gray-600 rounded" />
        <div className="animate-pulse flex-1 max-w-md h-8 bg-gray-200 dark:bg-gray-700 rounded-lg" />
      </div>

      {/* Body skeleton */}
      <div className="flex flex-1 overflow-hidden">
        {/* Filter sidebar skeleton */}
        <div className="hidden lg:block w-64 flex-shrink-0 p-4 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 space-y-4">
          <div className="animate-pulse h-5 w-20 bg-gray-300 dark:bg-gray-600 rounded" />
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="space-y-2">
              <div className="animate-pulse h-4 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="space-y-1 pl-2">
                {Array.from({ length: 3 }).map((_, j) => (
                  <div
                    key={j}
                    className="animate-pulse h-3 bg-gray-200 dark:bg-gray-700 rounded"
                    style={{ width: `${60 + j * 15}%` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Trail list skeleton */}
        <div className="hidden lg:flex w-80 flex-shrink-0 flex-col border-r border-gray-200 dark:border-gray-700">
          <div className="animate-pulse h-9 bg-gray-100 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-700" />
          <div className="p-2 space-y-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>

        {/* Map skeleton */}
        <div className="flex-1 animate-pulse bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
          <div className="text-gray-400 dark:text-gray-500 text-sm">Loading map…</div>
        </div>
      </div>
    </div>
  );
}
