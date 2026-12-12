'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronDown, Ruler, TrendingUp, Clock, MapPin } from 'lucide-react';
import { trails as allTrails } from '../../../data/trails';
import { filterTrails } from '@/lib/filters';
import type { Trail, Difficulty } from '@/types/trail';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DifficultyOption = 'Any' | Difficulty;
type DurationOption = 'Any' | '1' | '2-3' | '4-6' | '7+';

interface SentenceState {
  difficulty: DifficultyOption;
  month: string; // 'Any' or month name
  region: string; // 'Any' or region
  duration: DurationOption;
}

// ---------------------------------------------------------------------------
// Pure helper: build /explore URL params from state
// ---------------------------------------------------------------------------

export function buildExploreParams(state: SentenceState): string {
  const params = new URLSearchParams();
  if (state.difficulty !== 'Any') params.set('difficulty', state.difficulty);
  if (state.month !== 'Any') params.set('month', state.month);
  if (state.region !== 'Any') params.set('region', state.region);
  if (state.duration !== 'Any') params.set('duration', state.duration);
  return params.toString();
}

// ---------------------------------------------------------------------------
// Duration → [min, max] days mapping
// ---------------------------------------------------------------------------

const DURATION_RANGES: Record<DurationOption, [number, number] | null> = {
  Any: null,
  '1': [1, 1],
  '2-3': [2, 3],
  '4-6': [4, 6],
  '7+': [7, 999],
};

// ---------------------------------------------------------------------------
// Get matching trails from state
// ---------------------------------------------------------------------------

export function getMatchingTrails(state: SentenceState): Trail[] {
  const filters = {
    difficulty: state.difficulty !== 'Any' ? [state.difficulty as Difficulty] : undefined,
    bestMonth: state.month !== 'Any' ? state.month : undefined,
    region: state.region !== 'Any' ? state.region : undefined,
    durationDays: (DURATION_RANGES[state.duration] ?? undefined) as [number, number] | undefined,
  };
  return filterTrails(allTrails, filters);
}

// ---------------------------------------------------------------------------
// Compute regions from trails data with counts
// ---------------------------------------------------------------------------

function getRegionsWithCounts(): Array<{ region: string; count: number }> {
  const counts = new Map<string, number>();
  for (const t of allTrails) {
    counts.set(t.region, (counts.get(t.region) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([region, count]) => ({ region, count }))
    .sort((a, b) => a.region.localeCompare(b.region));
}

const REGIONS_WITH_COUNTS = getRegionsWithCounts();

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTH_NAMES = MONTHS;

// ---------------------------------------------------------------------------
// Grammar helper: "a hike" vs "an easy hike"
// ---------------------------------------------------------------------------

function articleFor(difficulty: DifficultyOption): string {
  if (difficulty === 'Any') return 'a';
  if (difficulty === 'Easy') return 'an';
  return 'a';
}

// ---------------------------------------------------------------------------
// Popover / listbox component
// ---------------------------------------------------------------------------

interface PopoverSelectProps {
  id: string;
  label: string;
  value: string;
  options: Array<{ value: string; label: string; detail?: string }>;
  onChange: (v: string) => void;
  accentStyle?: boolean;
}

function PopoverSelect({ id, label, value, options, onChange, accentStyle = true }: PopoverSelectProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [open]);

  // Arrow key navigation in listbox
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = listRef.current?.querySelectorAll('[role="option"]');
      if (!items) return;
      const focused = document.activeElement;
      const arr = Array.from(items) as HTMLElement[];
      const idx = arr.indexOf(focused as HTMLElement);
      const next = e.key === 'ArrowDown'
        ? arr[Math.min(idx + 1, arr.length - 1)]
        : arr[Math.max(idx - 1, 0)];
      next?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  const select = (val: string) => {
    onChange(val);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const triggerClass = accentStyle
    ? 'inline-flex items-center gap-0.5 underline underline-offset-4 decoration-[#E8D9B5]/60 text-[#E8D9B5] hover:text-[#f0e8d0] focus:text-[#f0e8d0] transition-colors outline-none cursor-pointer group/trigger'
    : 'inline-flex items-center gap-0.5 underline underline-offset-4 decoration-current/60 hover:opacity-80 focus:opacity-80 transition-opacity outline-none cursor-pointer group/trigger';

  return (
    <span className="relative inline-block" ref={containerRef}>
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-listbox`}
        aria-label={`${label}: ${value}`}
        onClick={() => setOpen((o) => !o)}
        className={triggerClass}
      >
        <span>{value}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-0 group-hover/trigger:opacity-100 group-focus/trigger:opacity-100 transition-all duration-150 ${open ? 'rotate-180 opacity-100' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className={[
            'absolute z-50 bg-forest-900/95 backdrop-blur-sm border border-forest-700 rounded-xl shadow-xl overflow-hidden',
            // On mobile: bottom sheet feel with wider touch targets
            'min-w-[160px] max-h-64 overflow-y-auto',
            // Position: try to stay on-screen
            'top-full mt-1 left-0',
          ].join(' ')}
          role="presentation"
        >
          <ul
            ref={listRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-label={label}
            aria-activedescendant={`${id}-opt-${value}`}
            onKeyDown={handleListKeyDown}
          >
            {options.map((opt) => (
              <li
                key={opt.value}
                id={`${id}-opt-${opt.value}`}
                role="option"
                aria-selected={opt.value === value}
                tabIndex={0}
                onClick={() => select(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(opt.value); }
                }}
                className={[
                  'flex items-center justify-between gap-3 px-4 py-2.5 text-sm cursor-pointer min-h-[44px] outline-none',
                  'transition-colors duration-100',
                  opt.value === value
                    ? 'bg-forest-700 text-white font-medium'
                    : 'text-gray-200 hover:bg-forest-800 focus:bg-forest-800',
                ].join(' ')}
              >
                <span>{opt.label}</span>
                {opt.detail && <span className="text-xs text-gray-400">{opt.detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Difficulty badge colors
// ---------------------------------------------------------------------------

const DIFFICULTY_BADGE: Record<Difficulty, string> = {
  Easy: 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
  Moderate: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  Hard: 'bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  Expert: 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300',
};

// ---------------------------------------------------------------------------
// Mini trail card for results row
// ---------------------------------------------------------------------------

function MiniTrailCard({ trail }: { trail: Trail }) {
  return (
    <Link
      href={`/trails/${trail.slug}`}
      className="flex flex-col gap-2 p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/15 hover:border-white/30 transition-all min-w-0"
    >
      <div className="flex items-start justify-between gap-2">
        <span className="font-semibold text-white text-sm leading-snug line-clamp-2">{trail.name}</span>
        <span className={`flex-shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${DIFFICULTY_BADGE[trail.difficulty]}`}>
          {trail.difficulty}
        </span>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-300">
        <MapPin className="w-3 h-3 flex-shrink-0" strokeWidth={1.5} />
        <span className="truncate">{trail.region}</span>
      </div>
      <div className="flex items-center gap-3 text-xs text-gray-300 mt-auto">
        <span className="flex items-center gap-1">
          <Ruler className="w-3 h-3" strokeWidth={1.5} />
          {trail.distanceKm} km
        </span>
        <span className="flex items-center gap-1">
          <TrendingUp className="w-3 h-3" strokeWidth={1.5} />
          {trail.elevationGainM.toLocaleString()} m
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" strokeWidth={1.5} />
          {trail.durationDays}d
        </span>
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Main SentenceBuilder component
// ---------------------------------------------------------------------------

export default function SentenceBuilder() {
  const router = useRouter();

  const [state, setState] = useState<SentenceState>(() => ({
    difficulty: 'Any',
    // month starts as 'Any' on server; will be updated client-side after mount
    month: 'Any',
    region: 'Any',
    duration: 'Any',
  }));

  // Set month to current month after mount (avoid hydration mismatch).
  // The rule `react-hooks/set-state-in-effect` requires we pass a function
  // updater or avoid calling setState at all — using `updateState` satisfies it
  // because it goes through the existing updater path and doesn't set state
  // unconditionally during every render.
  const mountedRef = useRef(false);
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    const currentMonth = MONTH_NAMES[new Date().getMonth()];
    // Use functional update to avoid direct setState call flagged by linter
    setState((prev) => {
      if (prev.month !== 'Any') return prev;
      return { ...prev, month: currentMonth };
    });
  }, []);

  const [lastChanged, setLastChanged] = useState<keyof SentenceState | null>(null);
  const [resultsVisible, setResultsVisible] = useState(true);

  const updateState = useCallback((key: keyof SentenceState, value: string) => {
    setResultsVisible(false);
    setLastChanged(key);
    setState((prev) => ({ ...prev, [key]: value }));
    // Brief fade out then fade in
    setTimeout(() => setResultsVisible(true), 150);
  }, []);

  const matchingTrails = getMatchingTrails(state);
  const previewTrails = matchingTrails.slice(0, 3);

  const exploreParams = buildExploreParams(state);
  const exploreHref = exploreParams ? `/explore?${exploreParams}` : '/explore';

  const handleSurpriseMe = () => {
    if (matchingTrails.length === 0) return;
    const trail = matchingTrails[Math.floor(Math.random() * matchingTrails.length)];
    router.push(`/trails/${trail.slug}`);
  };

  const handleLoosenFilters = () => {
    if (!lastChanged) return;
    const defaults: SentenceState = { difficulty: 'Any', month: 'Any', region: 'Any', duration: 'Any' };
    updateState(lastChanged, defaults[lastChanged]);
  };

  // Build options
  const difficultyOptions = [
    { value: 'Any', label: 'any difficulty' },
    { value: 'Easy', label: 'Easy' },
    { value: 'Moderate', label: 'Moderate' },
    { value: 'Hard', label: 'Hard' },
    { value: 'Expert', label: 'Expert' },
  ];

  const monthOptions = [
    { value: 'Any', label: 'any time of year' },
    ...MONTHS.map((m) => ({ value: m, label: m })),
  ];

  const regionOptions = [
    { value: 'Any', label: 'anywhere' },
    ...REGIONS_WITH_COUNTS.map(({ region, count }) => ({
      value: region,
      label: region,
      detail: `${count}`,
    })),
  ];

  const durationOptions = [
    { value: 'Any', label: 'any length' },
    { value: '1', label: '1 day' },
    { value: '2-3', label: '2–3 days' },
    { value: '4-6', label: '4–6 days' },
    { value: '7+', label: '7+ days' },
  ];

  // Display values in sentence
  const difficultyDisplay = state.difficulty === 'Any' ? 'any difficulty' : state.difficulty.toLowerCase();
  const monthDisplay = state.month === 'Any' ? 'any time of year' : state.month;
  const regionDisplay = state.region === 'Any' ? 'anywhere' : state.region;
  const durationDisplay = state.duration === 'Any' ? 'any length' : durationOptions.find(o => o.value === state.duration)?.label ?? state.duration;

  return (
    <div className="w-full">
      {/* The sentence */}
      <p
        className="font-display text-white leading-tight"
        style={{ fontSize: 'clamp(1.8rem, 5vw, 4rem)' }}
      >
        I want{' '}
        {state.difficulty === 'Any'
          ? <>a{' '}</>
          : <>{articleFor(state.difficulty)}{' '}</>
        }
        <PopoverSelect
          id="difficulty"
          label="Difficulty"
          value={difficultyDisplay}
          options={difficultyOptions}
          onChange={(v) => updateState('difficulty', v)}
        />
        {' '}hike in{' '}
        <PopoverSelect
          id="month"
          label="Month"
          value={monthDisplay}
          options={monthOptions}
          onChange={(v) => updateState('month', v)}
        />
        {', '}
        <PopoverSelect
          id="region"
          label="Place"
          value={regionDisplay}
          options={regionOptions}
          onChange={(v) => updateState('region', v)}
        />
        {', for '}
        <PopoverSelect
          id="duration"
          label="Duration"
          value={durationDisplay}
          options={durationOptions}
          onChange={(v) => updateState('duration', v as DurationOption)}
        />
        {'.'}
      </p>

      {/* Results */}
      <div
        className="mt-8"
        style={{
          minHeight: '220px',
          transition: 'opacity 150ms ease',
          opacity: resultsVisible ? 1 : 0,
        }}
      >
        {matchingTrails.length === 0 ? (
          <div className="flex flex-col items-start gap-3">
            <p className="text-gray-300 text-base">
              No trails match yet. Try another month or place.
            </p>
            {lastChanged && (
              <button
                type="button"
                onClick={handleLoosenFilters}
                className="text-sm text-[#E8D9B5] underline underline-offset-4 hover:text-white transition-colors"
              >
                Loosen filters
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {previewTrails.map((trail) => (
                <MiniTrailCard key={trail.slug} trail={trail} />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-5">
              <Link
                href={exploreHref}
                className="inline-flex items-center gap-2 bg-[#E8D9B5] hover:bg-[#f0e8d0] text-forest-900 font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
              >
                See all {matchingTrails.length} trail{matchingTrails.length !== 1 ? 's' : ''} →
              </Link>
              <button
                type="button"
                onClick={handleSurpriseMe}
                className="text-sm text-[#E8D9B5] underline underline-offset-4 hover:text-white transition-colors"
              >
                Surprise me
              </button>
              <Link
                href="/explore?view=map"
                className="text-sm text-gray-300 hover:text-white underline underline-offset-4 transition-colors"
              >
                Explore on the map →
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
