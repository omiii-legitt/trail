import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About the Data',
  description:
    'Trail Explorer uses trail data compiled from public sources. Understand how the data is gathered, what AI assistance was used, and the limitations of cost estimates and route information.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold text-forest-900 dark:text-white mb-8">
        About the Data
      </h1>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-forest-900 dark:text-white mb-3">
          Trail data sources
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Trail routes, distances, elevation figures, itineraries, and other details are
          compiled from publicly available sources including OpenStreetMap, tourism board
          publications, and community trip reports. All data is approximate. Routes,
          waypoints, and elevation profiles are not surveyed measurements and may not
          reflect current conditions on the ground.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-forest-900 dark:text-white mb-3">
          AI assistance
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          This site was built with AI-assisted tools — Kiro and Claude — with the owner
          directing requirements, testing, and deployment. Trail data compilation,
          itinerary structuring, and descriptions were also produced with AI assistance
          based on publicly available information.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-forest-900 dark:text-white mb-3">
          Cost estimates
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Trip cost figures shown in the planner are estimates based on documented
          assumptions — typical transport costs, permit fees, accommodation rates, and
          guide rates at the time of data entry. Prices change. Permit requirements are
          amended. Routes are rerouted or closed. Always verify current costs, permit
          requirements, and route conditions locally before any trek.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-forest-900 dark:text-white mb-3">
          Verify before you trek
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          This site is a planning aid, not a navigation tool. Check conditions with local
          guides, forest department offices, or trekking agencies before you travel.
          Weather, trail closures, permit offices, and road access all change with the
          season. The information here may be out of date.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-xl font-semibold text-forest-900 dark:text-white mb-3">
          Photos
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Photos come from Wikimedia Commons. The original author and license are shown
          wherever a photo appears on this site — in the home hero slideshow and on each
          trail detail page. Follow the source link to view the full attribution on
          Wikimedia.
        </p>
      </section>
    </main>
  );
}
