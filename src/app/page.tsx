import React, { Suspense } from 'react';
import Link from 'next/link';
import { Mountain, MapPin, Globe, Map } from 'lucide-react';
import { trails } from '../../data/trails';

export const dynamic = 'force-dynamic';
import TrailCard from '@/components/trail/TrailCard';
import BestMonthPicker from '@/components/ui/BestMonthPicker';
import CinematicHero from '@/components/hero/CinematicHero';
import type { CinematicHeroPhoto } from '@/components/hero/CinematicHero';
import PhotoStrip from '@/components/home/PhotoStrip';
import type { PhotoStripTrail } from '@/components/home/PhotoStrip';
import { createClient } from '@/lib/supabase/server';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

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
  { label: 'Odisha', region: 'Odisha' },
  { label: 'Andhra Pradesh', region: 'Andhra Pradesh' },
  { label: 'Madhya Pradesh & Central', region: 'Madhya Pradesh' },
  { label: 'North East India', region: 'northeast' },
  { label: 'West Bengal Hills', region: 'West Bengal' },
];

// ---------------------------------------------------------------------------
// Hero section (server component that fetches images + trail count)
// ---------------------------------------------------------------------------

// Month names for numeric month conversion
const MONTH_NAMES_FOR_FILTER = [
  '', // index 0 unused
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

interface HeroData {
  photos: CinematicHeroPhoto[];
  trailCount: number;
  startIndex: number;
  stripTrails: PhotoStripTrail[];
}

async function fetchHeroData(): Promise<HeroData> {
  // Default fallback count using local data
  const localCount = trails.length;

  try {
    const supabase = await createClient();

    // Fetch total trail count, hero photos, and strip trails in parallel
    const [countResult, photosResult, stripResult] = await Promise.all([
      (supabase.from('trails').select('id', { count: 'exact', head: true }) as unknown as Promise<{
        count: number | null;
        error: { message: string } | null;
      }>),
      (supabase
        .from('trails')
        .select('slug, name, image_url, image_thumb_url, image_source_url, region, max_altitude_m, difficulty, description')
        .not('image_url', 'is', null)
        .limit(5) as unknown as Promise<{
          data: Array<{
            slug: string;
            name: string;
            image_url: string | null;
            image_thumb_url: string | null;
            image_source_url: string | null;
            region: string | null;
            max_altitude_m: number | null;
            difficulty: string | null;
            description: string | null;
          }> | null;
          error: { message: string } | null;
        }>),
      (supabase
        .from('trails')
        .select('slug, name, image_url, region, max_altitude_m, duration_days, difficulty, best_months')
        .limit(200) as unknown as Promise<{
          data: Array<{
            slug: string;
            name: string;
            image_url: string | null;
            region: string | null;
            max_altitude_m: number | null;
            duration_days: number | null;
            difficulty: string | null;
            best_months: string[] | null;
          }> | null;
          error: { message: string } | null;
        }>),
    ]);

    const trailCount = countResult.count ?? localCount;

    if (photosResult.error) {
      console.error('[hero] Supabase error:', photosResult.error);
    }

    const photos: CinematicHeroPhoto[] =
      photosResult.data
        ?.filter((row) => row.image_url)
        .map((row) => ({
          image_url: row.image_url as string,
          image_thumb_url: row.image_thumb_url,
          image_source_url: row.image_source_url,
          name: row.name,
          slug: row.slug,
          state: row.region ?? undefined,
          max_altitude: row.max_altitude_m ?? undefined,
          difficulty: row.difficulty ?? undefined,
          description: row.description ?? undefined,
        })) ?? [];

    console.log('[hero] photos found:', photos.length);

    // Deterministic Trail of the Day selection — find that trail's index in photos
    const dateIndex = Math.floor(Date.now() / 86400000);
    const totdIdx = photos.length > 0 ? dateIndex % photos.length : 0;

    // Convert strip trails: best_months from string[] ("January"…) to number[] (1-12)
    const stripTrails: PhotoStripTrail[] = (stripResult.data ?? []).map((row) => {
      const bestMonthsNumeric: number[] = (row.best_months ?? [])
        .map((m) => MONTH_NAMES_FOR_FILTER.indexOf(m as typeof MONTH_NAMES_FOR_FILTER[number]))
        .filter((n) => n > 0);
      return {
        slug: row.slug,
        name: row.name,
        image_url: row.image_url ?? undefined,
        state: row.region ?? undefined,
        max_altitude: row.max_altitude_m ?? undefined,
        days: row.duration_days ?? undefined,
        difficulty: row.difficulty ?? undefined,
        best_months: bestMonthsNumeric,
      };
    });

    return { photos, trailCount, startIndex: totdIdx, stripTrails };
  } catch {
    return { photos: [], trailCount: localCount, startIndex: 0, stripTrails: [] };
  }
}

async function HeroSection() {
  const { photos, trailCount, startIndex, stripTrails } = await fetchHeroData();
  const currentMonth = new Date().getMonth() + 1;

  return (
    <>
      <CinematicHero photos={photos} trailCount={trailCount} startIndex={startIndex} />
      <PhotoStrip trails={stripTrails} currentMonth={currentMonth} />
    </>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getTrailsBySlug(slugs: string[]) {
  return slugs.flatMap((slug) => {
    const t = trails.find((tr) => tr.slug === slug);
    return t ? [t] : [];
  });
}

// ---------------------------------------------------------------------------
// Home page sections
// ---------------------------------------------------------------------------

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
        <div className="text-center mt-8">
          <Link
            href="/explore?view=map"
            className="inline-flex items-center gap-2 text-sm font-medium text-forest-600 dark:text-forest-400 hover:text-forest-700 dark:hover:text-forest-300 transition-colors"
          >
            <Globe className="w-4 h-4" aria-hidden="true" />
            Explore on the map &rarr;
          </Link>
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
      desc: 'Routes built from actual landmark waypoints — base villages, camps, passes, and summits — not generic lines on a map.',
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

// ---------------------------------------------------------------------------
// Home page
// ---------------------------------------------------------------------------

export default async function HomePage() {
  return (
    <>
      <Suspense fallback={
        <div
          className="relative w-full overflow-hidden"
          style={{
            minHeight: '100dvh',
            marginTop: '-4rem',
            background: 'linear-gradient(to bottom, #0b1f14 0%, #166534 60%, #0b1f14 100%)',
          }}
          aria-hidden="true"
        />
      }>
        <HeroSection />
      </Suspense>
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
    </>
  );
}
