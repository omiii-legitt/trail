import React, { Suspense } from 'react';
import Link from 'next/link';
import { Mountain, MapPin, Footprints, Globe, Map } from 'lucide-react';
import { trails } from '../../data/trails';
import TrailCard from '@/components/trail/TrailCard';
import { TrailMap } from '@/components/map';
import BestMonthPicker from '@/components/ui/BestMonthPicker';

// Computed at build time
const TRAIL_COUNT = trails.length;
const TRAIL_COUNT_BADGE = `${Math.floor(TRAIL_COUNT / 10) * 10}+`;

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
  { label: 'Himachal Pradesh', region: 'Himachal Pradesh' },
  { label: 'Uttarakhand', region: 'Uttarakhand' },
  { label: 'Ladakh', region: 'Ladakh' },
  { label: 'Sikkim', region: 'Sikkim' },
  { label: 'Kashmir', region: 'Jammu & Kashmir' },
  { label: 'Maharashtra (Sahyadri)', region: 'Maharashtra' },
  { label: 'Karnataka', region: 'Karnataka' },
  { label: 'Kerala', region: 'Kerala' },
  { label: 'Nepal Himalaya', region: 'Nepal' },
  // New regions
  { label: 'Odisha', region: 'Odisha' },
  { label: 'Andhra Pradesh', region: 'Andhra Pradesh' },
  { label: 'Madhya Pradesh & Central', region: 'Madhya Pradesh' },
  { label: 'North East India', region: 'northeast' },
  { label: 'West Bengal Hills', region: 'West Bengal' },
];

function getTrailsBySlug(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const t = trails.find((tr) => tr.slug === slug);
    return t ? [t] : [];
  });
}

function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 py-24 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d2419 0%, #1a4731 40%, #2d6a4f 70%, #1a3d2b 100%)',
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-forest-700/50 text-forest-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-forest-600/40">
          <Mountain className="w-4 h-4" aria-hidden="true" />
          <span>{TRAIL_COUNT_BADGE} Real Trails &middot; Free &middot; Open Source</span>
        </div>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
          Discover India &amp; Nepal&apos;s
          <span className="block text-forest-400"> Greatest Trails</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          Real routes, accurate data, free maps &mdash; from beginner walks to
          expert expeditions across the Himalayas, Western Ghats, and beyond.
        </p>

        <form
          action="/explore"
          method="get"
          className="flex items-center w-full max-w-xl mx-auto bg-white dark:bg-forest-800 rounded-xl shadow-lg overflow-hidden mb-8"
          role="search"
          aria-label="Search trails"
        >
          <span className="pl-4 text-gray-400" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="search"
            name="q"
            placeholder="Search trails, regions, difficulty..."
            className="flex-1 px-3 py-4 text-gray-900 dark:text-white bg-transparent placeholder-gray-400 outline-none text-base"
            aria-label="Search trails"
          />
          <button type="submit" className="bg-forest-600 hover:bg-forest-500 text-white font-semibold px-6 py-4 transition-colors h-full">
            Search
          </button>
        </form>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 bg-forest-500 hover:bg-forest-400 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base shadow-lg"
          >
            <Footprints className="w-5 h-5" aria-hidden="true" />
            Explore All Trails
          </Link>
          <Link
            href="/explore?view=map"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-base backdrop-blur-sm"
          >
            <Globe className="w-5 h-5" aria-hidden="true" />
            View on Map
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-60" aria-hidden="true">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </section>
  );
}

function HorizontalScrollSection({ title, subtitle, slugs, viewAllHref }: {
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
            <h2 className="font-display text-3xl font-bold text-forest-900 dark:text-white">{title}</h2>
            {subtitle && <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">{subtitle}</p>}
          </div>
          <Link href={viewAllHref} className="text-sm font-medium text-forest-600 dark:text-forest-400 hover:text-forest-700 dark:hover:text-forest-300 transition-colors whitespace-nowrap ml-4">
            View all &rarr;
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scroll-smooth" style={{ scrollbarWidth: 'thin' }}>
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
            <h2 className="font-display text-3xl font-bold text-forest-900 dark:text-white">Best for Beginners</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Easy, beginner-friendly trails to start your Himalayan adventure</p>
          </div>
          <Link href="/explore?difficulty=Easy" className="text-sm font-medium text-forest-600 dark:text-forest-400 hover:text-forest-700 dark:hover:text-forest-300 transition-colors whitespace-nowrap ml-4">
            View all &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {beginnerTrails.map((trail) => <TrailCard key={trail.slug} trail={trail} variant="full" />)}
        </div>
      </div>
    </section>
  );
}

function RegionQuickLinks() {
  return (
    <section className="py-16 px-4 bg-white dark:bg-forest-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-bold text-forest-900 dark:text-white mb-2 text-center">Explore by Region</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 text-sm">From the high passes of Ladakh to the lush forests of Kerala</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {REGIONS.map(({ label, region }) => {
            const NE_STATES = ['Nagaland','Mizoram','Tripura','Manipur','Meghalaya','Arunachal Pradesh','Assam','Sikkim'];
            let count: number;
            let href: string;
            if (region === 'Nepal') {
              count = trails.filter((t) => t.country === 'Nepal').length;
              href = '/explore?country=Nepal';
            } else if (region === 'northeast') {
              count = trails.filter((t) => NE_STATES.includes(t.region)).length;
              href = '/explore?region=northeast';
            } else if (region === 'Madhya Pradesh') {
              count = trails.filter((t) => t.region === 'Madhya Pradesh' || t.region === 'Chhattisgarh' || t.region === 'Jharkhand').length;
              href = '/explore?region=Madhya+Pradesh';
            } else {
              count = trails.filter((t) => t.region === region).length;
              href = `/explore?region=${encodeURIComponent(region)}`;
            }
            if (count === 0) return null;
            return (
              <Link key={region} href={href} className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border-2 border-[var(--border)] hover:border-forest-500 hover:bg-forest-50 dark:hover:bg-forest-800/40 transition-all group">
                <MapPin className="w-6 h-6 text-forest-500 group-hover:text-forest-600" aria-hidden="true" />
                <span className="font-semibold text-gray-900 dark:text-white text-xs text-center group-hover:text-forest-700 dark:group-hover:text-forest-300 transition-colors leading-tight">{label}</span>
                <span className="text-xs text-[var(--muted)]">{count} trail{count !== 1 ? 's' : ''}</span>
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
      icon: <Map className="w-10 h-10 text-forest-400" aria-hidden="true" />,
      title: 'Real Trail Data',
      desc: 'Routes built from actual landmark waypoints \u2014 base villages, camps, passes, and summits \u2014 not generic lines on a map.',
    },
    {
      icon: <Globe className="w-10 h-10 text-forest-400" aria-hidden="true" />,
      title: 'Free Maps, Always',
      desc: 'Powered by OpenFreeMap, OpenTopoMap, and Esri Satellite imagery. No API key, no subscription, no cost.',
    },
    {
      icon: <Mountain className="w-10 h-10 text-forest-400" aria-hidden="true" />,
      title: 'Open Source',
      desc: 'Fully open source under MIT. Fork it, improve it, deploy your own. Trail data is yours to use.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 bg-forest-900 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl font-bold mb-2 text-center">Why Trail Explorer?</h2>
        <p className="text-forest-300 text-center mb-12 text-sm max-w-xl mx-auto">Built for hikers, by hikers. No paywalls, no inflated data, no guesswork.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="flex flex-col items-start gap-3 p-6 rounded-2xl bg-forest-800/50 border border-forest-700/50">
              {icon}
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
        <h2 className="font-display text-3xl font-bold text-forest-900 dark:text-white mb-2 text-center">All Trails on the Map</h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-8 text-sm">Click any pin to explore the trail</p>
        <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-forest-800">
          <TrailMap trails={trails} height="400px" showLayerSwitcher={false} className="w-full" />
        </div>
        <div className="text-center mt-6">
          <Link href="/explore?view=map" className="inline-flex items-center gap-2 bg-forest-600 hover:bg-forest-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
            <Globe className="w-5 h-5" aria-hidden="true" />
            Open Full Map
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<div className="py-16 px-4 bg-white dark:bg-forest-900" aria-hidden="true" />}>
        <BestMonthPicker />
      </Suspense>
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
