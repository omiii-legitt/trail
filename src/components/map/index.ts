'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { MapSkeleton } from './TrailMap';
import { MapErrorBoundary } from './MapErrorBoundary';
import type { TrailMapProps } from './TrailMap';

export { MapSkeleton };
export type { TrailMapProps };

const TrailMapInner = dynamic(() => import('./TrailMap'), {
  ssr: false,
  loading: () => React.createElement(MapSkeleton, null),
});

// Wrap in error boundary so a map crash never takes down the full page
export function TrailMap(props: TrailMapProps) {
  return React.createElement(
    MapErrorBoundary,
    { height: props.height, children: React.createElement(TrailMapInner, props) }
  );
}
