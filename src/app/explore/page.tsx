import React from 'react';
import type { Metadata } from 'next';
import { trails } from '../../../data/trails';
import ExploreClient from './client';

export const metadata: Metadata = {
  title: 'Explore Trails – Trail Explorer',
  description:
    'Browse and filter hiking trails across India and Nepal. Find your perfect trek with difficulty, duration, and region filters.',
};

export default function ExplorePage() {
  return <ExploreClient trails={trails} />;
}
