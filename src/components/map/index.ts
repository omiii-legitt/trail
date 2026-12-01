'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { MapSkeleton } from './TrailMap';

export { MapSkeleton };
export type { TrailMapProps } from './TrailMap';

export const TrailMap = dynamic(() => import('./TrailMap'), {
  ssr: false,
  loading: () => React.createElement(MapSkeleton, null),
});
