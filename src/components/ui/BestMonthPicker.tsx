'use client';

import React from 'react';
import Link from 'next/link';
import { trails } from '../../../data/trails';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function countForMonth(month: string) {
  return trails.filter((t) => t.bestMonths.includes(month)).length;
}

export default function BestMonthPicker() {
  const currentMonth = MONTHS[new Date().getMonth()];

  return (
    <section className="py-16 px-4 bg-white dark:bg-forest-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-700 text-forest-900 dark:text-white mb-2 text-center">
          Best Time to Trek
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8">
          Pick a month to see which trails are hikeable then
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {MONTHS.map((month) => {
            const count = countForMonth(month);
            const isCurrentMonth = month === currentMonth;
            return (
              <Link
                key={month}
                href={`/explore?month=${encodeURIComponent(month)}`}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all text-center group ${
                  isCurrentMonth
                    ? 'border-forest-500 bg-forest-50 dark:bg-forest-800/60 shadow-md'
                    : 'border-gray-200 dark:border-forest-800 hover:border-forest-400 dark:hover:border-forest-500 hover:bg-forest-50 dark:hover:bg-forest-800/40'
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    isCurrentMonth
                      ? 'text-forest-700 dark:text-forest-300'
                      : 'text-gray-700 dark:text-gray-300 group-hover:text-forest-700 dark:group-hover:text-forest-300'
                  }`}
                >
                  {month.slice(0, 3)}
                </span>
                <span
                  className={`text-xs mt-1 ${
                    isCurrentMonth
                      ? 'text-forest-500 dark:text-forest-400 font-semibold'
                      : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {count} trails
                </span>
                {isCurrentMonth && (
                  <span className="mt-1 text-xs bg-forest-500 text-white px-1.5 py-0.5 rounded-full">
                    Now
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
