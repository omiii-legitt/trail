'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Trail, Difficulty, TrailTag } from '@/types/trail';
import {
  filterTrails,
  sortTrails,
  getRegions,
  type TrailFilters,
  type SortKey,
} from '@/lib/filters';
import { createSearchIndex } from '@/lib/search';
import TrailCard from '@/components/trail/TrailCard';
import { TrailMap } from '@/components/map';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const DIFFICULTIES: Difficulty[] = ['Easy', 'Moderate', 'Hard', 'Expert'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const ALL_TAGS: TrailTag[] = [
  'snow',
  'lake',
  'pass',
  'peak',
  'waterfall',
  'cultural',
  'beginner-friendly',
  'glacier',
  'forest',
  'desert',
  'river',
  'temple',
];
const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'name', label: 'Name' },
  { value: 'distance', label: 'Distance' },
  { value: 'difficulty', label: 'Difficulty' },
  { value: 'elevation', label: 'Elevation' },
];

// ---------------------------------------------------------------------------
// URL â†” state helpers
// ---------------------------------------------------------------------------

function readFiltersFromParams(params: URLSearchParams): TrailFilters {
  const difficulty = params.getAll('difficulty') as Difficulty[];
  const country = (params.get('country') ?? '') as TrailFilters['country'];
  const region = params.get('region') ?? '';
  const maxDistanceKm = params.has('maxDist')
    ? Number(params.get('maxDist'))
    : undefined;
  const maxElevationGainM = params.has('maxElev')
    ? Number(params.get('maxElev'))
    : undefined;
  const durationMin = params.has('durMin') ? Number(params.get('durMin')) : 1;
  const durationMax = params.has('durMax') ? Number(params.get('durMax')) : 30;
  const bestMonth = params.get('month') ?? '';
  const tags = params.getAll('tag') as TrailTag[];

  return {
    difficulty: difficulty.length ? difficulty : [],
    country,
    region,
    maxDistanceKm,
    maxElevationGainM,
    durationDays: [durationMin, durationMax],
    bestMonth,
    tags,
  };
}

function writeFiltersToParams(
  filters: TrailFilters,
  sort: SortKey
): URLSearchParams {
  const p = new URLSearchParams();
  filters.difficulty?.forEach((d) => p.append('difficulty', d));
  if (filters.country) p.set('country', filters.country);
  if (filters.region) p.set('region', filters.region);
  if (filters.maxDistanceKm !== undefined)
    p.set('maxDist', String(filters.maxDistanceKm));
  if (filters.maxElevationGainM !== undefined)
    p.set('maxElev', String(filters.maxElevationGainM));
  const [durMin, durMax] = filters.durationDays ?? [1, 30];
  if (durMin !== 1) p.set('durMin', String(durMin));
  if (durMax !== 30) p.set('durMax', String(durMax));
  if (filters.bestMonth) p.set('month', filters.bestMonth);
  filters.tags?.forEach((t) => p.append('tag', t));
  if (sort !== 'name') p.set('sort', sort);
  return p;
}

// ---------------------------------------------------------------------------
// Skeleton loader
// ---------------------------------------------------------------------------

function TrailCardSkeleton() {
  return (
    <div className="animate-pulse flex items-start gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <span className="mt-1 flex-shrink-0 w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-600" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
        <div className="flex gap-3">
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-16" />
          <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-10" />
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Filter sidebar section wrapper
// ---------------------------------------------------------------------------

function FilterSection({
  title,
  defaultOpen = true,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[var(--border)] pb-3 mb-3 last:border-0 last:mb-0 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center justify-between w-full text-sm font-semibold text-[var(--foreground)] py-1 hover:text-forest-600 transition-colors"
        aria-expanded={open}
      >
        {title}
        <span aria-hidden="true" className="text-xs text-gray-400">
          {open ? 'â–²' : 'â–¼'}
        </span>
      </button>
      {open && <div className="mt-2">{children}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

interface ExploreClientProps {
  trails: Trail[];
}

export default function ExploreClient({ trails }: ExploreClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  // Parse initial state from URL
  const initialFilters = useMemo(
    () => readFiltersFromParams(searchParams),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const initialSort = (searchParams.get('sort') as SortKey) ?? 'name';

  const [filters, setFilters] = useState<TrailFilters>(initialFilters);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [selectedSlug, setSelectedSlug] = useState<string | undefined>(undefined);
  const [mobileView, setMobileView] = useState<'list' | 'map'>('list');
  const [isLoading, setIsLoading] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Build search index once (kept for future use)
  const searchIndex = useMemo(() => createSearchIndex(trails), [trails]);

  // Computed filtered + sorted trails
  const filteredTrails = useMemo(() => {
    const filtered = filterTrails(trails, filters);
    return sortTrails(filtered, sort);
  }, [trails, filters, sort]);

  // Regions derived from all trails
  const regions = useMemo(() => getRegions(trails), [trails]);

  // Count active filters for the mobile badge
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.difficulty && filters.difficulty.length > 0) count++;
    if (filters.country) count++;
    if (filters.region) count++;
    if (filters.maxDistanceKm !== undefined) count++;
    if (filters.maxElevationGainM !== undefined) count++;
    const [min, max] = filters.durationDays ?? [1, 30];
    if (min !== 1 || max !== 30) count++;
    if (filters.bestMonth) count++;
    if (filters.tags && filters.tags.length > 0) count += filters.tags.length;
    return count;
  }, [filters]);

  // Simulate initial loading skeleton
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(t);
  }, []);

  // Sync filters â†’ URL
  useEffect(() => {
    const params = writeFiltersToParams(filters, sort);
    const qs = params.toString();
    startTransition(() => {
      router.replace(qs ? `/explore?${qs}` : '/explore', { scroll: false });
    });
  }, [filters, sort, router]);

  // Scroll trail list card into view when selected
  useEffect(() => {
    if (!selectedSlug) return;
    const el = cardRefs.current.get(selectedSlug);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedSlug]);

  // ---- handlers ----

  const handleTrailSelect = useCallback((slug: string) => {
    setSelectedSlug((prev) => (prev === slug ? undefined : slug));
  }, []);

  const toggleDifficulty = (d: Difficulty) => {
    setFilters((prev) => {
      const current = prev.difficulty ?? [];
      const next = current.includes(d)
        ? current.filter((x) => x !== d)
        : [...current, d];
      return { ...prev, difficulty: next };
    });
  };

  const toggleTag = (tag: TrailTag) => {
    setFilters((prev) => {
      const current = prev.tags ?? [];
      const next = current.includes(tag)
        ? current.filter((x) => x !== tag)
        : [...current, tag];
      return { ...prev, tags: next };
    });
  };

  const resetFilters = () => {
    setFilters({
      difficulty: [],
      country: '',
      region: '',
      maxDistanceKm: undefined,
      maxElevationGainM: undefined,
      durationDays: [1, 30],
      bestMonth: '',
      tags: [],
    });
  };

  // ---- sidebar filter panel ----

  const filterSidebar = (
    <aside
      className="w-full h-full overflow-y-auto p-4 bg-[var(--sidebar)] border-r border-[var(--border)]"
      aria-label="Filter trails"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-[var(--foreground)]">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs text-forest-600 dark:text-forest-400 hover:underline"
          >
            Clear all ({activeFilterCount})
          </button>
        )}
      </div>

      {/* Difficulty */}
      <FilterSection title="Difficulty">
        <div className="flex flex-wrap gap-1.5">
          {DIFFICULTIES.map((d) => {
            const checked = (filters.difficulty ?? []).includes(d);
            const pillColors: Record<string, string> = {
              Easy:     checked ? 'bg-green-600 text-white border-green-600' : 'border-green-300 text-green-700 dark:border-green-800 dark:text-green-400',
              Moderate: checked ? 'bg-amber-500 text-white border-amber-500' : 'border-amber-300 text-amber-700 dark:border-amber-800 dark:text-amber-400',
              Hard:     checked ? 'bg-orange-500 text-white border-orange-500' : 'border-orange-300 text-orange-700 dark:border-orange-800 dark:text-orange-400',
              Expert:   checked ? 'bg-red-600 text-white border-red-600'   : 'border-red-300 text-red-700 dark:border-red-800 dark:text-red-400',
            };
            return (
              <button
                key={d}
                type="button"
                onClick={() => toggleDifficulty(d)}
                aria-pressed={checked}
                className={`text-xs font-medium px-3 py-1 rounded-full border transition-all ${pillColors[d]}`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Country */}
      <FilterSection title="Country">
        <div className="flex gap-1">
          {(['', 'India', 'Nepal'] as const).map((c) => (
            <button
              key={c || 'all'}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, country: c, region: '' }))}
              aria-pressed={filters.country === c}
              className={`flex-1 text-xs font-medium py-1.5 rounded-lg border transition-colors ${
                filters.country === c
                  ? 'bg-forest-600 text-white border-forest-600'
                  : 'bg-[var(--card)] text-[var(--muted)] border-[var(--border)] hover:border-forest-400'
              }`}
            >
              {c || 'All'}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Region */}
      <FilterSection title="Region">
        <select
          value={filters.region ?? ''}
          onChange={(e) => setFilters((prev) => ({ ...prev, region: e.target.value }))}
          className="w-full text-sm border border-[var(--border)] rounded-lg px-2 py-1.5 bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
          aria-label="Filter by region"
        >
          <option value="">All regions</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Distance slider */}
      <FilterSection title="Max Distance (km)">
        <div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>0 km</span>
            <span className="font-medium text-gray-700 dark:text-gray-200">
              {filters.maxDistanceKm ?? 200} km
            </span>
            <span>200 km</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            step={5}
            value={filters.maxDistanceKm ?? 200}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, maxDistanceKm: Number(e.target.value) }))
            }
            className="w-full accent-forest-600"
            aria-label="Maximum distance in kilometres"
          />
        </div>
      </FilterSection>

      {/* Elevation slider */}
      <FilterSection title="Max Elevation Gain (m)">
        <div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
            <span>0 m</span>
            <span className="font-medium text-gray-700 dark:text-gray-200">
              {filters.maxElevationGainM ?? 6000} m
            </span>
            <span>6000 m</span>
          </div>
          <input
            type="range"
            min={0}
            max={6000}
            step={100}
            value={filters.maxElevationGainM ?? 6000}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, maxElevationGainM: Number(e.target.value) }))
            }
            className="w-full accent-forest-600"
            aria-label="Maximum elevation gain in metres"
          />
        </div>
      </FilterSection>

      {/* Duration range */}
      <FilterSection title="Duration (days)">
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={1}
            max={filters.durationDays?.[1] ?? 30}
            value={filters.durationDays?.[0] ?? 1}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                durationDays: [
                  Math.max(1, Number(e.target.value)),
                  prev.durationDays?.[1] ?? 30,
                ],
              }))
            }
            className="w-16 text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-600"
            aria-label="Minimum duration in days"
          />
          <span className="text-sm text-gray-500">â€“</span>
          <input
            type="number"
            min={filters.durationDays?.[0] ?? 1}
            max={30}
            value={filters.durationDays?.[1] ?? 30}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                durationDays: [
                  prev.durationDays?.[0] ?? 1,
                  Math.min(30, Number(e.target.value)),
                ],
              }))
            }
            className="w-16 text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-green-600"
            aria-label="Maximum duration in days"
          />
          <span className="text-sm text-gray-500">days</span>
        </div>
      </FilterSection>

      {/* Best month */}
      <FilterSection title="Best Month" defaultOpen={false}>
        <select
          value={filters.bestMonth ?? ''}
          onChange={(e) => setFilters((prev) => ({ ...prev, bestMonth: e.target.value }))}
          className="w-full text-sm border border-[var(--border)] rounded-lg px-2 py-1.5 bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
          aria-label="Filter by best month"
        >
          <option value="">Any month</option>
          {MONTHS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </FilterSection>

      {/* Tags */}
      <FilterSection title="Tags" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">
          {ALL_TAGS.map((tag) => {
            const active = (filters.tags ?? []).includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`text-xs px-2 py-1 rounded-full border transition-colors ${
                  active
                    ? 'bg-green-700 border-green-700 text-white'
                    : 'border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-green-500 dark:hover:border-green-500'
                }`}
                aria-pressed={active}
                aria-label={`Toggle ${tag} tag filter`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </FilterSection>
    </aside>
  );

  // ---- trail list ----

  const trailList = (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Sort bar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border)] bg-[var(--sidebar)] flex-shrink-0">
        <span className="text-xs text-[var(--muted)]">
          {filteredTrails.length} trail{filteredTrails.length !== 1 ? 's' : ''}
        </span>
        <div className="flex items-center gap-2">
          <label htmlFor="sort-select" className="text-xs text-[var(--muted)]">Sort:</label>
          <select
            id="sort-select"
            value={sort}
            onChange={e => setSort(e.target.value as SortKey)}
            className="text-xs py-1 px-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Scrollable list */}
      <div ref={listRef} className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {isLoading ? (
          Array.from({ length: 8 }).map((_, i) => <TrailCardSkeleton key={i} />)
        ) : filteredTrails.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <div className="w-12 h-12 rounded-full bg-[var(--border)] flex items-center justify-center mb-3">
              <svg className="w-6 h-6 text-[var(--muted)]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" /></svg>
            </div>
            <p className="font-semibold text-[var(--foreground)] mb-1">No trails found</p>
            <p className="text-sm text-[var(--muted)] mb-4">Try adjusting your filters</p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-lg transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          filteredTrails.map((trail) => (
            <div
              key={trail.slug}
              ref={(el) => {
                if (el) cardRefs.current.set(trail.slug, el);
                else cardRefs.current.delete(trail.slug);
              }}
            >
              <TrailCard
                trail={trail}
                variant="compact"
                selected={selectedSlug === trail.slug}
                onClick={() => handleTrailSelect(trail.slug)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );

  // ---- render ----

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[var(--sidebar)]">
      {/* Mobile list/map toggle bar */}
      <div className="flex lg:hidden flex-shrink-0 items-center justify-between px-4 py-2 border-b border-[var(--border)] bg-[var(--card)]">
        <span className="text-sm font-medium text-[var(--foreground)]">
          {filteredTrails.length} trails
        </span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMobileView('list')}
            className={`relative text-xs px-4 py-1.5 rounded-lg transition-colors ${
              mobileView === 'list' ? 'bg-forest-600 text-white' : 'bg-[var(--sidebar)] text-[var(--muted)]'
            }`}
            aria-pressed={mobileView === 'list'}
          >
            List
            {activeFilterCount > 0 && mobileView !== 'list' && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-forest-500 text-white text-xs rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileView('map')}
            className={`text-xs px-4 py-1.5 rounded-lg transition-colors ${
              mobileView === 'map' ? 'bg-forest-600 text-white' : 'bg-[var(--sidebar)] text-[var(--muted)]'
            }`}
            aria-pressed={mobileView === 'map'}
          >
            Map
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop: sidebar + list + map */}
        <div className="hidden lg:flex flex-1 overflow-hidden">
          {/* Filter sidebar */}
          <div className="w-64 flex-shrink-0 overflow-y-auto border-r border-[var(--border)]">
            {filterSidebar}
          </div>
          {/* Trail list */}
          <div className="w-80 flex-shrink-0 border-r border-[var(--border)]">
            {trailList}
          </div>
          {/* Map panel */}
          <div className="flex-1 relative">
            <TrailMap
              trails={filteredTrails}
              selectedTrailSlug={selectedSlug}
              onTrailSelect={handleTrailSelect}
              height="100%"
              className="absolute inset-0"
              fitBoundsOnTrailsChange={true}
            />
          </div>
        </div>

        {/* Mobile: tab-driven view */}
        <div className="flex lg:hidden flex-1 flex-col overflow-hidden">
          {mobileView === 'list' ? (
            <div className="flex flex-col flex-1 overflow-hidden">
              <details className="border-b border-[var(--border)] flex-shrink-0">
                <summary className="px-4 py-2 text-sm font-semibold text-[var(--foreground)] cursor-pointer list-none flex items-center justify-between">
                  <span>
                    Filters
                    {activeFilterCount > 0 && (
                      <span className="ml-2 inline-flex items-center justify-center w-5 h-5 bg-forest-600 text-white text-xs rounded-full">
                        {activeFilterCount}
                      </span>
                    )}
                  </span>
                  <span className="text-xs text-[var(--muted)]">▼</span>
                </summary>
                <div className="max-h-80 overflow-y-auto">{filterSidebar}</div>
              </details>
              <div className="flex-1 overflow-hidden">{trailList}</div>
            </div>
          ) : (
            <div className="flex-1 relative">
              <TrailMap
                trails={filteredTrails}
                selectedTrailSlug={selectedSlug}
                onTrailSelect={(slug) => {
                  handleTrailSelect(slug);
                  setMobileView('list');
                }}
                height="100%"
                className="absolute inset-0"
                fitBoundsOnTrailsChange={true}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}