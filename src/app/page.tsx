import React from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { trails } from '../../data/trails';
import TrailCard from '@/components/trail/TrailCard';
import { MapSkeleton } from '@/components/map';

// Dynamic import – no SSR for map
const TrailMap = dynamic(() => import('@/components/map/TrailMap'), {
  ssr: false,
  loading: () => <MapSkeleton height="400px" />,
});

// ─── Static data ──────────────────────────────────────────────────────────────

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const TRENDING_INDIA_SLUGS = [
  'kedarkantha',
  'valley-of-flowers',
  'roopkund',
  'hampta-pass',
  'kashmir-great-lakes',
  'markha-valley',
];

const BEGINNER_SLUGS = [
  'triund',
  'kheerganga',
  'poon-hill',
  'chopta-tungnath',
];

const NEPAL_ICONIC_SLUGS = [
  'everest-base-camp',
  'annapurna-circuit',
  'annapurna-base-camp',
  'langtang-valley',
];

const REGIONS = [
  { label: 'Himachal Pradesh', icon: '🏔️', region: 'Himachal Pradesh' },
  { label: 'Uttarakhand', icon: '🌿', region: 'Uttarakhand' },
  { label: 'Ladakh', icon: '🏜️', region: 'Ladakh' },
  { label: 'Sikkim', icon: '🌸', region: 'Sikkim' },
  { label: 'Kashmir', icon: '❄️', region: 'Kashmir' },
  { label: 'Western Ghats', icon: '🌳', region: 'Western Ghats' },
  { label: 'Kerala', icon: '🍃', region: 'Kerala' },
  { label: 'Nepal Himalaya', icon: '🗻', region: 'Nepal Himalaya' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getTrailsBySlug(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const t = trails.find((tr) => tr.slug === slug);
    return t ? [t] : [];
  });
}

function countForMonth(month: string) {
  return trails.filter((t) => t.bestMonths.includes(month)).length;
}

// ─── Components ───────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d2419 0%, #1a4731 40%, #2d6a4f 70%, #1a3d2b 100%)',
      }}
    >
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-forest-700/50 text-forest-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-forest-600/40">
          <span aria-hidden="true">🏔️</span>
          <span>40+ Real Trails · Free · Open Source</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-700 text-white leading-tight tracking-tight mb-6">
          Discover India &amp; Nepal&apos;s
          <span className="block text-forest-400"> Greatest Trails</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Real routes, accurate data, free maps — from beginner walks to
          expert expeditions across the Himalayas, Western Ghats, and beyond.
        </p>

        {/* Search bar */}
        <form
          action="/explore"
          method="get"
          className="flex items-center w-full max-w-xl mx-auto bg-white dark:bg-forest-800 rounded-xl shadow-lg overflow-hidden mb-8"
          role="search"
          aria-label="Search trails"
        >
          <span className="pl-4 text-gray-400" aria-hidden="true">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="search"
            name="q"
            placeholder="Search trails, regions, difficulty…"
            className="flex-1 px-3 py-4 text-gray-900 dark:text-white bg-transparent placeholder-gray-400 outline-none text-base"
            aria-label="Search trails"
          />
          <button
            type="submit"
            className="bg-forest-600 hover:bg-forest-500 text-white font-semibold px-6 py-4 transition-colors h-full"
          >
            Search
          </button>
        </form>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 bg-forest-500 hover:bg-forest-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base shadow-lg"
          >
            <span aria-hidden="true">🥾</span>
            Explore All Trails
          </Link>
          <Link
            href="/explore?view=map"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base backdrop-blur-sm"
          >
            <span aria-hidden="true">🗺️</span>
            View on Map
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-60" aria-hidden="true">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </section>
  );
}

function BestMonthPicker() {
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

function HorizontalScrollSection({
  title,
  subtitle,
  slugs,
  viewAllHref,
}: {
  title: string;
  subtitle?: string;
  slugs: string[];
  viewAllHref: string;
}) {
  const sectionTrails = getTrailsBySlug(slugs);

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-3xl font-700 text-forest-900 dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">{subtitle}</p>
            )}
          </div>
          <Link
            href={viewAllHref}
            className="text-sm font-medium text-forest-600 dark:text-forest-400 hover:text-forest-700 dark:hover:text-forest-300 transition-colors whitespace-nowrap ml-4"
          >
            View all →
          </Link>
        </div>
        <div
          className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'thin' }}
        >
          {sectionTrails.map((trail) => (
            <div key={trail.slug} className="flex-shrink-0 w-72 snap-start">
              <TrailCard trail={trail} variant="full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestForBeginners() {
  const beginnerTrails = getTrailsBySlug(BEGINNER_SLUGS);

  return (
    <section className="py-16 px-4 bg-forest-50 dark:bg-forest-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-3xl font-700 text-forest-900 dark:text-white">
              Best for Beginners
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
              Easy, beginner-friendly trails to start your Himalayan adventure
            </p>
          </div>
          <Link
            href="/explore?difficulty=Easy"
            className="text-sm font-medium text-forest-600 dark:text-forest-400 hover:text-forest-700 dark:hover:text-forest-300 transition-colors whitespace-nowrap ml-4"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {beginnerTrails.map((trail) => (
            <TrailCard key={trail.slug} trail={trail} variant="full" />
          ))}
        </div>
      </div>
    </section>
  );
}

function RegionQuickLinks() {
  return (
    <section className="py-16 px-4 bg-white dark:bg-forest-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-700 text-forest-900 dark:text-white mb-2 text-center">
          Explore by Region
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 text-sm">
          From the high passes of Ladakh to the lush forests of Kerala
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {REGIONS.map(({ label, icon, region }) => {
            const count = trails.filter((t) =>
              t.region.toLowerCase().includes(region.toLowerCase()) ||
              (region === 'Nepal Himalaya' && t.country === 'Nepal')
            ).length;

            return (
              <Link
                key={region}
                href={`/explore?region=${encodeURIComponent(region)}`}
                className="flex flex-col items-center justify-center gap-2 p-6 rounded-xl border-2 border-gray-200 dark:border-forest-800 hover:border-forest-500 dark:hover:border-forest-500 hover:bg-forest-50 dark:hover:bg-forest-800/40 transition-all group"
              >
                <span className="text-3xl" role="img" aria-hidden="true">
                  {icon}
                </span>
                <span className="font-semibold text-gray-900 dark:text-white text-sm text-center group-hover:text-forest-700 dark:group-hover:text-forest-300 transition-colors">
                  {label}
                </span>
                {count > 0 && (
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {count} trail{count !== 1 ? 's' : ''}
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

function AboutSection() {
  const features = [
    {
      icon: '🗺️',
      title: 'Real Trail Data',
      desc: 'Routes built from actual landmark waypoints — base villages, camps, passes, and summits — not generic lines on a map.',
    },
    {
      icon: '🆓',
      title: 'Free Maps, Always',
      desc: 'Powered by OpenFreeMap, OpenTopoMap, and Esri Satellite imagery. No API key, no subscription, no cost.',
    },
    {
      icon: '🌐',
      title: 'Open Source',
      desc: 'Fully open source under MIT. Fork it, improve it, deploy your own. Trail data is yours to use.',
    },
  ];

  return (
    <section
      id="about"
      className="py-20 px-4 bg-forest-900 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-700 mb-2 text-center">
          Why Trail Explorer?
        </h2>
        <p className="text-forest-300 text-center mb-12 text-sm max-w-xl mx-auto">
          Built for hikers, by hikers. No paywalls, no inflated data, no guesswork.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col items-start gap-3 p-6 rounded-2xl bg-forest-800/50 border border-forest-700/50"
            >
              <span className="text-4xl" role="img" aria-hidden="true">
                {icon}
              </span>
              <h3 className="font-display text-xl font-semibold text-white">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MiniMapPreview() {
  return (
    <section className="py-16 px-4 bg-white dark:bg-forest-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-700 text-forest-900 dark:text-white mb-2 text-center">
          All Trails on the Map
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 text-sm">
          Click any pin to explore the trail
        </p>
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-forest-800">
          <TrailMap
            trails={trails}
            height="400px"
            showLayerSwitcher={false}
            className="w-full"
          />
        </div>
        <div className="text-center mt-6">
          <Link
            href="/explore?view=map"
            className="inline-flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            <span aria-hidden="true">🗺️</span>
            Open Full Map
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BestMonthPicker />
      <HorizontalScrollSection
        title="Trending in India"
        subtitle="Most popular trails across the Indian Himalayas"
        slugs={TRENDING_INDIA_SLUGS}
        viewAllHref="/explore?country=India"
      />
      <BestForBeginners />
      <HorizontalScrollSection
        title="Iconic Nepal Treks"
        subtitle="Classic routes through the heart of the Himalayas"
        slugs={NEPAL_ICONIC_SLUGS}
        viewAllHref="/explore?country=Nepal"
      />
      <RegionQuickLinks />
      <AboutSection />
      <MiniMapPreview />
    </>
  );
}
