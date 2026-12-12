import React from 'react';
import type { Metadata } from 'next';
import ProfileClient from './client';

export const metadata: Metadata = {
  title: 'My Profile | Trail Explorer',
  description: 'View your hiking stats, completed trails, favorites, and reviews.',
  alternates: {
    canonical: '/profile',
  },
};

export default function ProfilePage() {
  return <ProfileClient />;
}
