import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0a1a0f] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6" aria-hidden="true">
        🏔️
      </div>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Page not found
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist. It may have moved or the URL
        is incorrect.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="px-6 py-3 bg-[#1a4731] hover:bg-[#2d6a4f] text-white rounded-lg font-medium transition-colors"
        >
          Go home
        </Link>
        <Link
          href="/explore"
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Explore trails
        </Link>
      </div>
    </main>
  );
}
