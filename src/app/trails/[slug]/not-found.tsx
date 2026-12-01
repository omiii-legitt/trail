import React from 'react';
import Link from 'next/link';

export default function TrailNotFound() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 flex flex-col items-center justify-center px-4 text-center">
      <div className="text-7xl mb-6" aria-hidden="true">
        🏔️
      </div>
      <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-3">
        Trail not found
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
        That trail doesn&apos;t exist in our database. It may have been renamed or the URL is
        incorrect.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/explore"
          className="px-5 py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-lg font-medium transition-colors"
        >
          Browse all trails
        </Link>
        <Link
          href="/"
          className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
