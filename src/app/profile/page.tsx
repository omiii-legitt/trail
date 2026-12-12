import React from 'react';
import type { Metadata } from 'next';
import ProfileClient from './client';
import { getTrailsWithImages } from '@/lib/trails-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'My Profile | Trail Explorer',
  description: 'View your saved trails, completed hikes and ratings.',
  alternates: {
    canonical: '/profile',
  },
};

export default async function ProfilePage() {
  const trails = await getTrailsWithImages();
  return <ProfileClient trails={trails} />;
}
