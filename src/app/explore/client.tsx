'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import { ChevronDown, ChevronUp, Search, X, SlidersHorizontal, Mountain } from 'lucide-react';
import { FixedSizeList, type ListChildComponentProps } from 'react-window';
import type { Trail, Difficulty, TrailTag } from '@/types/trail';
import {
  filterTrails,
  sortTrails,
  getRegions,
  type TrailFilters,
  type SortKey,
} from '@/lib/filters';
import { createSearchIndex, searchTrails } from '@/lib/search';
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
// URL <-> state helpers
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
        <span
          aria-hidden="true"
          className={`inline-block text-[var(--muted)] transition-transform duration-200 ${open ? '' : 'rotate-180'}`}
        >
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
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
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Close filters panel on Escape key
  useEffect(() => {
    if (!filtersOpen) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setFiltersOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filtersOpen]);
  const [searchQuery, setSearchQuery] = useState(() => {
    // Initialise from URL ?q= so the hero search box navigates correctly
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });
  const [listHeight, setListHeight] = useState(800);
  const listRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Measure the list container so the virtualized list fills it exactly
  useEffect(() => {
    if (!listRef.current) return;
    const measure = () => setListHeight(listRef.current?.clientHeight ?? 600);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [isLoading]);

  // Build search index once
  const searchIndex = useMemo(() => createSearchIndex(trails), [trails]);
  const searchResultSlugs = useMemo(() => {
    if (searchQuery.trim().length < 2) return null;
    return new Set(searchTrails(searchIndex, searchQuery.trim()).map((t) => t.slug));
  }, [searchIndex, searchQuery]);

  // Computed filtered + sorted trails (search-aware)
  const filteredTrails = useMemo(() => {
    const filtered = filterTrails(trails, filters);
    const searched = searchResultSlugs ? filtered.filter((t) => searchResultSlugs.has(t.slug)) : filtered;
    return sortTrails(searched, sort);
  }, [trails, filters, sort, searchResultSlugs]);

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

// Sync filters -> URL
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

  // A dot on the map opens that trail's page. Remember that we left from the
  // map, so Back returns to the map on mobile instead of the list.
  const handleMapPinClick = useCallback((slug: string) => {
    sessionStorage.setItem('explore-view', 'map');
    router.push(`/trails/${slug}`);
  }, [router]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (sessionStorage.getItem('explore-view') !== 'map') return;
      sessionStorage.removeItem('explore-view');
      setMobileView('map');
    }, 0);
    return () => clearTimeout(t);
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
          {regions.map((r) => {
            const count = trails.filter((t) => t.region === r).length;
            return (
              <option key={r} value={r}>
                {r} ({count})
              </option>
            );
          })}
        </select>
      </FilterSection>

      {/* Distance slider */}
      <FilterSection title="Max Distance (km)">
        <div>
          <div className="flex justify-between text-xs text-[var(--muted)] mb-1">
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
          <div className="flex justify-between text-xs text-[var(--muted)] mb-1">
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
            className="w-16 text-sm border border-[var(--border)] rounded-lg px-2 py-1 bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
            aria-label="Minimum duration in days"
          />
          <span className="text-sm text-[var(--muted)]">to</span>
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
            className="w-16 text-sm border border-[var(--border)] rounded-lg px-2 py-1 bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500"
            aria-label="Maximum duration in days"
          />
          <span className="text-sm text-[var(--muted)]">days</span>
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


  // ---- render ----

  return (
    // Explicit height: viewport minus the global navbar (h-16 = 4rem).
    // This bounds every child; no flex-size feedback is possible.
    <div className="flex flex-col h-[calc(100dvh-4rem)] overflow-hidden bg-[var(--sidebar)]">
      {/* Mobile list/map toggle bar */}
      <div className="flex lg:hidden flex-shrink-0 items-center justify-between px-4 py-2 border-b border-[var(--border)] bg-[var(--card)]">
        <span className="text-sm font-medium text-[var(--foreground)]">
          {filteredTrails.length} trails
        </span>
        <div className="flex gap-1">
          <button type="button" onClick={() => setMobileView('list')}
            className={`relative text-xs px-4 py-1.5 rounded-lg transition-colors ${mobileView === 'list' ? 'bg-forest-600 text-white' : 'bg-[var(--sidebar)] text-[var(--muted)]'}`}
            aria-pressed={mobileView === 'list'}>
            List
            {activeFilterCount > 0 && mobileView !== 'list' && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-forest-500 text-white text-xs rounded-full flex items-center justify-center">{activeFilterCount}</span>
            )}
          </button>
          <button type="button" onClick={() => setMobileView('map')}
            className={`text-xs px-4 py-1.5 rounded-lg transition-colors ${mobileView === 'map' ? 'bg-forest-600 text-white' : 'bg-[var(--sidebar)] text-[var(--muted)]'}`}
            aria-pressed={mobileView === 'map'}>
            Map
          </button>
          <button type="button" onClick={() => setFiltersOpen(true)}
            className="ml-1 relative text-xs px-4 py-1.5 rounded-lg bg-[var(--sidebar)] text-[var(--muted)] border border-[var(--border)]"
            aria-label="Open filters">
            <SlidersHorizontal className="w-4 h-4 inline" />
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-forest-500 text-white text-xs rounded-full flex items-center justify-center">{activeFilterCount}</span>
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT PANE: search + quick chips + sort + list (desktop & mobile list) */}
        <div className={`${mobileView === 'list' ? 'flex' : 'hidden lg:flex'} flex-col w-full lg:w-[440px] lg:flex-shrink-0 min-w-0 border-r border-[var(--border)] bg-[var(--card)]`}>
          {/* Search input */}
          <div className="relative p-3 border-b border-[var(--border)]">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted)] pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search trails, regions, tags..."
              aria-label="Search trails"
              className="w-full pl-10 pr-9 py-2 text-sm rounded-lg border border-[var(--border)] bg-[var(--sidebar)] text-[var(--foreground)] placeholder-[var(--muted)] focus:outline-none focus:ring-1 focus:ring-forest-500"
            />
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} aria-label="Clear search"
                className="absolute right-6 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--foreground)]">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick-filter chips: difficulty pills + Filters button */}
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--border)] overflow-x-auto">
            {DIFFICULTIES.map((d) => {
              const checked = (filters.difficulty ?? []).includes(d);
              const pill: Record<string, string> = {
                Easy: checked ? 'bg-green-600 text-white border-green-600' : 'border-green-300 text-green-700 dark:border-green-800 dark:text-green-400',
                Moderate: checked ? 'bg-amber-500 text-white border-amber-500' : 'border-amber-300 text-amber-700 dark:border-amber-800 dark:text-amber-400',
                Hard: checked ? 'bg-orange-500 text-white border-orange-500' : 'border-orange-300 text-orange-700 dark:border-orange-800 dark:text-orange-400',
                Expert: checked ? 'bg-red-600 text-white border-red-600' : 'border-red-300 text-red-700 dark:border-red-800 dark:text-red-400',
              };
              return (
                <button key={d} type="button" onClick={() => toggleDifficulty(d)} aria-pressed={checked}
                  className={`flex-shrink-0 text-xs font-medium px-3 py-1 rounded-full border transition-all ${pill[d]}`}>
                  {d}
                </button>
              );
            })}
            <span className="flex-1" />
            <button type="button" onClick={() => setFiltersOpen(true)}
              className="relative flex-shrink-0 flex items-center gap-1 text-xs font-medium px-3 py-1 rounded-full border border-[var(--border)] text-[var(--muted)] hover:border-forest-400 hover:text-[var(--foreground)]"
              aria-label="Open full filters">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 bg-forest-500 text-white text-[10px] rounded-full flex items-center justify-center">{activeFilterCount}</span>
              )}
            </button>
          </div>

          {/* Active filter chips (dismissible) */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap gap-1.5 px-3 py-2 border-b border-[var(--border)] bg-[var(--sidebar)]">
              {(filters.difficulty ?? []).map((d) => (
                <button key={d} type="button" onClick={() => toggleDifficulty(d)}
                  className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-forest-600 text-white">
                  {d} <X className="w-3 h-3" />
                </button>
              ))}
              {filters.country && (
                <button type="button" onClick={() => setFilters((p) => ({ ...p, country: '' }))}
                  className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-forest-600 text-white">
                  {filters.country} <X className="w-3 h-3" />
                </button>
              )}
              <button type="button" onClick={resetFilters}
                className="text-xs text-[var(--muted)] underline hover:text-[var(--foreground)]">
                Clear all
              </button>
            </div>
          )}

          {/* Active filter heading (shown when a region/month/country is active) */}
          {(filters.region || filters.country || filters.bestMonth || searchQuery.trim().length >= 2) && (
            <div className="px-3 py-2 border-b border-[var(--border)] bg-[var(--sidebar)] text-sm font-semibold text-[var(--foreground)]">
              {filters.region === 'northeast' && 'Trails in North East India'}
              {filters.region === 'Madhya Pradesh' && 'Trails in Central India (MP, Chhattisgarh, Jharkhand)'}
              {filters.region && filters.region !== 'northeast' && filters.region !== 'Madhya Pradesh' && `Trails in ${filters.region}`}
              {filters.country && !filters.region && `Trails in ${filters.country}`}
              {filters.bestMonth && !filters.region && !filters.country && `Best in ${filters.bestMonth}`}
              {searchQuery.trim().length >= 2 && `Results for "${searchQuery.trim()}"`}
            </div>
          )}

          {/* Results + sort bar */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--border)] bg-[var(--sidebar)] flex-shrink-0">
            <span className="text-xs text-[var(--muted)]">
              {filteredTrails.length} trail{filteredTrails.length !== 1 ? 's' : ''}
            </span>
            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[var(--muted)]">Sort:</label>
              <select id="sort-select" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}
                className="text-xs py-1 px-2 rounded-lg border border-[var(--border)] bg-[var(--card)] text-[var(--foreground)] focus:outline-none focus:ring-1 focus:ring-forest-500">
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Trail list — virtualized for smooth scrolling at 300+ cards */}
          <div ref={listRef} className="flex-1 overflow-hidden p-2">
            {isLoading ? (
              <div className="space-y-1.5">
                {Array.from({ length: 8 }).map((_, i) => <TrailCardSkeleton key={i} />)}
              </div>
            ) : filteredTrails.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                <div className="w-12 h-12 rounded-full bg-[var(--border)] flex items-center justify-center mb-3">
                  <Mountain className="w-6 h-6 text-[var(--muted)]" />
                </div>
                <p className="font-semibold text-[var(--foreground)] mb-1">No trails found</p>
                <p className="text-sm text-[var(--muted)] mb-4">Try adjusting your filters</p>
                <button type="button" onClick={resetFilters}
                  className="text-sm px-4 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-lg transition-colors">
                  Clear filters
                </button>
              </div>
            ) : (
              <FixedSizeList
                height={listHeight}
                width="100%"
                itemCount={filteredTrails.length}
                itemSize={112}
                itemKey={(index) => filteredTrails[index].slug}
                style={{ overflowX: 'hidden' }}
              >
                {({ index, style }: ListChildComponentProps) => {
                  const trail = filteredTrails[index];
                  return (
                    <div key={trail.slug} style={style}>
                      <TrailCard
                        trail={trail}
                        variant="compact"
                        selected={selectedSlug === trail.slug}
                        onClick={() => handleTrailSelect(trail.slug)}
                      />
                    </div>
                  );
                }}
              </FixedSizeList>
            )}
          </div>
        </div>

        {/* RIGHT PANE: map fills remaining space (desktop & mobile map) */}
        <div className={`${mobileView === 'map' ? 'flex' : 'hidden lg:flex'} flex-1 relative min-h-0 min-w-0`}>
          <TrailMap
            trails={filteredTrails}
            selectedTrailSlug={selectedSlug}
            onTrailSelect={handleMapPinClick}
            height="100%"
            fitBoundsOnTrailsChange={true}
          />
        </div>
      </div>

      {/* FULL FILTERS SLIDE-OVER — rendered in a Portal so overflow:hidden on parent doesn't clip it */}
      {filtersOpen && typeof document !== 'undefined' && createPortal(
        <div className="fixed inset-0 z-[200] flex" role="dialog" aria-modal="true" aria-label="Trail filters"
          onClick={(e) => { if (e.target === e.currentTarget) setFiltersOpen(false); }}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" onClick={() => setFiltersOpen(false)} />
          <div className="relative ml-auto h-full w-full max-w-sm bg-[var(--card)] border-l border-[var(--border)] shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <h2 className="text-base font-bold text-[var(--foreground)]">Filters</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close filters"
                className="p-1 rounded-lg text-[var(--muted)] hover:bg-[var(--sidebar)]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {filterSidebar}
            </div>
            <div className="sticky bottom-0 flex gap-2 p-3 border-t border-[var(--border)] bg-[var(--card)]">
              <button type="button" onClick={resetFilters}
                className="flex-1 text-sm py-2 rounded-lg border border-[var(--border)] text-[var(--muted)] hover:border-forest-400">
                Clear all
              </button>
              <button type="button" onClick={() => setFiltersOpen(false)}
                className="flex-1 text-sm py-2 rounded-lg bg-forest-600 text-white hover:bg-forest-700">
                Show {filteredTrails.length} trails
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
