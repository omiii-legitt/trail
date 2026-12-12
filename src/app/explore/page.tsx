import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { getTrailsWithImages } from '@/lib/trails-data';
import ExploreClient from './client';
import { MapSkeleton } from '@/components/map';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Explore Trails – Trail Explorer',
  description:
    'Browse and filter hiking trails across India and Nepal. Find your perfect trek with difficulty, duration, and region filters.',
  alternates: {
    canonical: '/explore',
  },
};

// ExploreClient calls useSearchParams() which requires a Suspense boundary.
// Without it Next.js App Router bails on the entire client subtree in production.
export default async function ExplorePage() {
  const trails = await getTrailsWithImages();
  return (
    <Suspense
      fallback={
        <div className="flex flex-col h-screen overflow-hidden bg-[var(--sidebar)]">
          <div className="flex flex-1 overflow-hidden">
            <div className="hidden lg:flex flex-col w-[440px] flex-shrink-0 border-r border-[var(--border)] bg-[var(--card)] animate-pulse">
              <div className="h-12 border-b border-[var(--border)] bg-[var(--sidebar)]" />
              <div className="h-10 border-b border-[var(--border)] bg-[var(--sidebar)]" />
              <div className="flex-1 p-2 space-y-2">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-xl bg-[var(--border)]" />
                ))}
              </div>
            </div>
            <div className="flex-1">
              <MapSkeleton height="100%" />
            </div>
          </div>
        </div>
      }
    >
      <ExploreClient trails={trails} />
    </Suspense>
  );
}
