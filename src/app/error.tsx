'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  const router = useRouter();

  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <main className="min-h-screen bg-white dark:bg-[#0a1a0f] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl mb-6" aria-hidden="true">
        ⚠️
      </div>
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
        Something went wrong
      </h1>
      <p className="text-lg text-gray-600 dark:text-gray-400 mb-2 max-w-md">
        {error.message || 'An unexpected error occurred. Please try again.'}
      </p>
      {error.digest && (
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-8 font-mono">
          Error ID: {error.digest}
        </p>
      )}
      {!error.digest && <div className="mb-8" />}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={() => {
            reset();
            router.refresh();
          }}
          className="px-6 py-3 bg-[#1a4731] hover:bg-[#2d6a4f] text-white rounded-lg font-medium transition-colors"
        >
          Try again
        </button>
        <Link
          href="/"
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Go home
        </Link>
      </div>
    </main>
  );
}
