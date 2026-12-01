import React from 'react';

function SkeletonBlock({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-gray-700 rounded ${className ?? ''}`}
    />
  );
}

export default function TrailDetailLoading() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero skeleton */}
      <div className="relative h-72 md:h-96 w-full bg-gray-200 dark:bg-gray-700 animate-pulse">
        <div className="absolute inset-0 flex flex-col justify-end p-6 gap-3">
          <SkeletonBlock className="h-8 w-2/3" />
          <SkeletonBlock className="h-5 w-1/3" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
        {/* Stats strip */}
        <div className="grid grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-20 rounded-xl" />
          ))}
        </div>

        {/* Map placeholder */}
        <SkeletonBlock className="h-96 rounded-xl" />

        {/* Elevation profile */}
        <SkeletonBlock className="h-48 rounded-xl" />

        {/* Weather */}
        <SkeletonBlock className="h-40 rounded-xl" />

        {/* Two column sections */}
        <div className="grid md:grid-cols-2 gap-6">
          <SkeletonBlock className="h-48 rounded-xl" />
          <SkeletonBlock className="h-48 rounded-xl" />
        </div>

        {/* Itinerary */}
        <SkeletonBlock className="h-64 rounded-xl" />

        {/* Similar trails */}
        <div className="grid md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-44 rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
}
