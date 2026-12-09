import React from 'react';

function SkeletonCard() {
  return (
    <div className="animate-pulse flex items-start gap-3 p-3 rounded-xl border border-[var(--border)] bg-[var(--card)]">
      <span className="mt-1.5 flex-shrink-0 w-2.5 h-2.5 rounded-full bg-[var(--border)]" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-4 bg-[var(--border)] rounded w-3/4" />
        <div className="h-3 bg-[var(--border)] rounded w-1/2 opacity-60" />
        <div className="flex gap-3">
          <div className="h-3 bg-[var(--border)] rounded w-14 opacity-60" />
          <div className="h-3 bg-[var(--border)] rounded w-14 opacity-60" />
          <div className="h-3 bg-[var(--border)] rounded w-8 opacity-60" />
        </div>
      </div>
    </div>
  );
}

export default function ExploreLoading() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[var(--sidebar)]">
      <div className="flex flex-1 overflow-hidden">
        {/* Left pane skeleton */}
        <div className="hidden lg:flex flex-col w-[440px] flex-shrink-0 border-r border-[var(--border)] bg-[var(--card)]">
          {/* Search bar skeleton */}
          <div className="animate-pulse p-3 border-b border-[var(--border)]">
            <div className="h-9 rounded-lg bg-[var(--sidebar)]" />
          </div>
          {/* Quick chips skeleton */}
          <div className="animate-pulse flex gap-1.5 px-3 py-2 border-b border-[var(--border)]">
            {['Easy', 'Moderate', 'Hard', 'Expert'].map((d) => (
              <div key={d} className="h-6 w-20 rounded-full bg-[var(--border)]" />
            ))}
          </div>
          {/* Results bar skeleton */}
          <div className="animate-pulse flex items-center justify-between px-3 py-2 border-b border-[var(--border)] bg-[var(--sidebar)]">
            <div className="h-3 w-16 rounded bg-[var(--border)]" />
            <div className="h-7 w-32 rounded-lg bg-[var(--border)]" />
          </div>
          {/* Cards skeleton */}
          <div className="flex-1 p-2 space-y-1.5 overflow-hidden">
            {Array.from({ length: 10 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </div>

        {/* Map skeleton */}
        <div className="flex-1 animate-pulse bg-[var(--border)] flex items-center justify-center">
          <span className="text-[var(--muted)] text-sm">Loading map...</span>
        </div>
      </div>
    </div>
  );
}
