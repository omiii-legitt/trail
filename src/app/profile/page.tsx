import React from 'react';
import ProfileClient from './client';

export const metadata = {
  title: 'My Profile | Trail Explorer',
  description: 'View your hiking stats, completed trails, favorites, and reviews.',
};

export default function ProfilePage() {
  return <ProfileClient />;
}
