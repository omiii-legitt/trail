'use client';

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, Search } from 'lucide-react';
import { trails as allTrails } from '../../../data/trails';
import { filterTrails } from '@/lib/filters';
import type { Difficulty } from '@/types/trail';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

type DifficultyOption = 'Any' | Difficulty;
type LengthOption = 'Any' | '1' | '2-3' | '4-6' | '7+';

interface FilterState {
  difficulty: DifficultyOption;
  month: string;
  region: string;
  length: LengthOption;
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DIFFICULTY_OPTIONS: Array<{ value: DifficultyOption; label: string }> = [
  { value: 'Any', label: 'Any' },
  { value: 'Easy', label: 'Easy' },
  { value: 'Moderate', label: 'Moderate' },
  { value: 'Hard', label: 'Hard' },
  { value: 'Expert', label: 'Expert' },
];

const LENGTH_OPTIONS: Array<{ value: LengthOption; label: string; range: [number, number] | null }> = [
  { value: 'Any', label: 'Any', range: null },
  { value: '1', label: '1 day', range: [1, 1] },
  { value: '2-3', label: '2–3 days', range: [2, 3] },
  { value: '4-6', label: '4–6 days', range: [4, 6] },
  { value: '7+', label: '7+ days', range: [7, 30] },
];

// Pre-compute regions with counts (runs once at module load, client-only)
const REGIONS_WITH_COUNTS: Array<{ region: string; count: number }> = (() => {
  const counts = new Map<string, number>();
  for (const t of allTrails) {
    counts.set(t.region, (counts.get(t.region) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([region, count]) => ({ region, count }))
    .sort((a, b) => a.region.localeCompare(b.region));
})();

// ---------------------------------------------------------------------------
// Build /explore URL from filter state
// ---------------------------------------------------------------------------

export function buildFilterParams(state: FilterState): string {
  const p = new URLSearchParams();
  if (state.difficulty !== 'Any') p.set('difficulty', state.difficulty);
  if (state.month !== 'Any') p.set('month', state.month);
  if (state.region !== 'Any') p.set('region', state.region);
  const lengthOpt = LENGTH_OPTIONS.find((o) => o.value === state.length);
  if (lengthOpt?.range) {
    const [min, max] = lengthOpt.range;
    p.set('durMin', String(min));
    p.set('durMax', String(max));
  }
  return p.toString();
}

// ---------------------------------------------------------------------------
// Compute live matching trail count from filter state
// ---------------------------------------------------------------------------

export function countMatchingTrails(state: FilterState): number {
  const lengthOpt = LENGTH_OPTIONS.find((o) => o.value === state.length);
  return filterTrails(allTrails, {
    difficulty: state.difficulty !== 'Any' ? [state.difficulty as Difficulty] : undefined,
    bestMonth: state.month !== 'Any' ? state.month : undefined,
    region: state.region !== 'Any' ? state.region : undefined,
    durationDays: (lengthOpt?.range ?? undefined) as [number, number] | undefined,
  }).length;
}

// ---------------------------------------------------------------------------
// Popover / bottom-sheet selector
// ---------------------------------------------------------------------------

interface SelectorProps {
  id: string;
  label: string;
  displayValue: string;
  options: Array<{ value: string; label: string; detail?: string }>;
  onChange: (v: string) => void;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

function Selector({
  id,
  label,
  displayValue,
  options,
  onChange,
  isOpen,
  onOpen,
  onClose,
}: SelectorProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [isOpen, onClose]);

  // Close on Escape, return focus to trigger
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  // Arrow-key navigation inside the listbox
  const handleListKeyDown = (e: React.KeyboardEvent) => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('[role="option"]');
    if (!items) return;
    const arr = Array.from(items);
    const focused = document.activeElement as HTMLElement;
    const idx = arr.indexOf(focused);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      arr[Math.min(idx + 1, arr.length - 1)]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      arr[Math.max(idx - 1, 0)]?.focus();
    } else if (e.key === 'Tab') {
      onClose();
    }
  };

  const select = useCallback(
    (val: string) => {
      onChange(val);
      onClose();
      triggerRef.current?.focus();
    },
    [onChange, onClose],
  );

  return (
    <div ref={containerRef} className="relative h-full flex-1 min-w-0">
      {/* Trigger */}
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-label={`${label}: ${displayValue}`}
        onClick={() => (isOpen ? onClose() : onOpen())}
        className="w-full h-full flex flex-col items-start justify-center gap-0.5 px-4 py-3 text-left transition-colors hover:bg-white/10 focus:outline-none focus:bg-white/10 rounded-xl"
        style={{ minHeight: '44px' }}
      >
        <span
          className="text-[10px] font-semibold uppercase tracking-widest"
          style={{ color: 'rgba(232,217,181,0.7)' }}
        >
          {label}
        </span>
        <span className="flex items-center gap-1 text-sm font-medium text-white leading-none">
          {displayValue}
          <ChevronDown
            className={`w-3.5 h-3.5 opacity-60 flex-shrink-0 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
            strokeWidth={1.5}
          />
        </span>
      </button>

      {/* Desktop popover */}
      {isOpen && (
        <div
          className={[
            // Hidden on mobile (bottom sheet takes over), shown md+
            'hidden md:block',
            'absolute z-50 top-full mt-2 left-0',
            'min-w-[180px] max-h-64 overflow-y-auto',
            'rounded-xl shadow-2xl',
            'border border-white/20',
          ].join(' ')}
          style={{
            background: 'rgba(11,31,20,0.96)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
          role="presentation"
        >
          <ul
            ref={listRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-label={label}
            aria-activedescendant={`${id}-opt-${displayValue}`}
            onKeyDown={handleListKeyDown}
          >
            {options.map((opt) => (
              <li
                key={opt.value}
                id={`${id}-opt-${opt.value}`}
                role="option"
                aria-selected={opt.label === displayValue}
                tabIndex={0}
                onClick={() => select(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    select(opt.value);
                  }
                }}
                className={[
                  'flex items-center justify-between gap-3 px-4 py-2.5 text-sm cursor-pointer',
                  'min-h-[44px] outline-none transition-colors duration-100',
                  opt.label === displayValue
                    ? 'bg-green-800/80 text-white font-medium'
                    : 'text-gray-200 hover:bg-white/10 focus:bg-white/10',
                ].join(' ')}
              >
                <span>{opt.label}</span>
                {opt.detail && (
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {opt.detail}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Mobile bottom sheet */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 z-50 flex flex-col justify-end"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={onClose}
          role="presentation"
        >
          <div
            className="rounded-t-2xl overflow-hidden"
            style={{
              background: 'rgba(11,31,20,0.98)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              maxHeight: '70vh',
            }}
            onClick={(e) => e.stopPropagation()}
            role="presentation"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.3)' }} />
            </div>
            <p className="text-center text-xs font-semibold uppercase tracking-widest py-2" style={{ color: 'rgba(232,217,181,0.7)' }}>
              {label}
            </p>
            <ul
              role="listbox"
              aria-label={label}
              className="overflow-y-auto pb-safe-area-inset-bottom"
              style={{ maxHeight: 'calc(70vh - 80px)' }}
              onKeyDown={handleListKeyDown}
            >
              {options.map((opt) => (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={opt.label === displayValue}
                  tabIndex={0}
                  onClick={() => select(opt.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      select(opt.value);
                    }
                  }}
                  className={[
                    'flex items-center justify-between gap-3 px-6 py-3.5 text-sm cursor-pointer',
                    'min-h-[44px] outline-none transition-colors duration-100',
                    opt.label === displayValue
                      ? 'bg-green-800/80 text-white font-medium'
                      : 'text-gray-200 hover:bg-white/10 focus:bg-white/10',
                  ].join(' ')}
                >
                  <span>{opt.label}</span>
                  {opt.detail && (
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>
                      {opt.detail}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// FilterBar
// ---------------------------------------------------------------------------

export default function FilterBar() {
  const router = useRouter();

  // Server-side: month is "Any" to avoid hydration mismatch.
  // After mount: set to current month.
  const [state, setState] = useState<FilterState>({
    difficulty: 'Any',
    month: 'Any',
    region: 'Any',
    length: 'Any',
  });

  useEffect(() => {
    const currentMonth = MONTHS[new Date().getMonth()];
    queueMicrotask(() => {
      setState((prev) => {
        if (prev.month !== 'Any') return prev;
        return { ...prev, month: currentMonth };
      });
    });
  }, []);

  // Track which popover is open (only one at a time)
  const [openId, setOpenId] = useState<string | null>(null);

  const openSelector = useCallback((id: string) => setOpenId(id), []);
  const closeSelector = useCallback(() => setOpenId(null), []);

  const update = useCallback(<K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setState((prev) => ({ ...prev, [key]: value }));
  }, []);

  const matchCount = countMatchingTrails(state);

  const handleSearch = () => {
    const params = buildFilterParams(state);
    router.push(params ? `/explore?${params}` : '/explore');
  };

  // Build option lists
  const difficultyOpts = DIFFICULTY_OPTIONS.map((o) => ({ value: o.value, label: o.label }));

  const monthOpts = [
    { value: 'Any', label: 'Any' },
    ...MONTHS.map((m) => ({ value: m, label: m })),
  ];

  const regionOpts = [
    { value: 'Any', label: 'Anywhere' },
    ...REGIONS_WITH_COUNTS.map(({ region, count }) => ({
      value: region,
      label: region,
      detail: String(count),
    })),
  ];

  const lengthOpts = LENGTH_OPTIONS.map((o) => ({ value: o.value, label: o.label }));

  // Display labels for each segment
  const diffDisplay = state.difficulty === 'Any' ? 'Any' : state.difficulty;
  const monthDisplay = state.month === 'Any' ? 'Any' : state.month;
  const regionDisplay = state.region === 'Any' ? 'Anywhere' : state.region;
  const lengthDisplay = LENGTH_OPTIONS.find((o) => o.value === state.length)?.label ?? 'Any';

  return (
    /*
     * Glass pill: semi-transparent forest-green background + backdrop-blur.
     * On desktop: single row. On mobile: 2×2 grid with Search below.
     */
    <div
      className="w-full"
      style={{ maxWidth: '900px' }}
      role="search"
      aria-label="Filter trails"
    >
      {/* Desktop layout: single row */}
      <div
        className="hidden md:flex items-stretch rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(11,31,20,0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* Difficulty */}
        <Selector
          id="fb-difficulty"
          label="Difficulty"
          displayValue={diffDisplay}
          options={difficultyOpts}
          onChange={(v) => update('difficulty', v as DifficultyOption)}
          isOpen={openId === 'fb-difficulty'}
          onOpen={() => openSelector('fb-difficulty')}
          onClose={closeSelector}
        />

        {/* Divider */}
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />

        {/* Month */}
        <Selector
          id="fb-month"
          label="Month"
          displayValue={monthDisplay}
          options={monthOpts}
          onChange={(v) => update('month', v)}
          isOpen={openId === 'fb-month'}
          onOpen={() => openSelector('fb-month')}
          onClose={closeSelector}
        />

        {/* Divider */}
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />

        {/* Place */}
        <Selector
          id="fb-region"
          label="Place"
          displayValue={regionDisplay}
          options={regionOpts}
          onChange={(v) => update('region', v)}
          isOpen={openId === 'fb-region'}
          onOpen={() => openSelector('fb-region')}
          onClose={closeSelector}
        />

        {/* Divider */}
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />

        {/* Length */}
        <Selector
          id="fb-length"
          label="Length"
          displayValue={lengthDisplay}
          options={lengthOpts}
          onChange={(v) => update('length', v as LengthOption)}
          isOpen={openId === 'fb-length'}
          onOpen={() => openSelector('fb-length')}
          onClose={closeSelector}
        />

        {/* Search button */}
        <button
          type="button"
          onClick={handleSearch}
          className="flex-shrink-0 flex items-center gap-2 px-6 m-2 rounded-xl font-semibold text-sm transition-all"
          style={{
            background: '#E8D9B5',
            color: '#0b1f14',
            minHeight: '44px',
            whiteSpace: 'nowrap',
          }}
          aria-label={`Search ${matchCount} trails`}
        >
          <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          Search {matchCount} trails
        </button>
      </div>

      {/* Mobile layout: 2×2 grid + search button */}
      <div
        className="md:hidden rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(11,31,20,0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        {/* 2×2 grid */}
        <div className="grid grid-cols-2">
          {/* Difficulty */}
          <Selector
            id="fb-difficulty-m"
            label="Difficulty"
            displayValue={diffDisplay}
            options={difficultyOpts}
            onChange={(v) => update('difficulty', v as DifficultyOption)}
            isOpen={openId === 'fb-difficulty-m'}
            onOpen={() => openSelector('fb-difficulty-m')}
            onClose={closeSelector}
          />

          {/* Right-top divider */}
          <div className="relative">
            {/* Left border */}
            <div className="absolute left-0 top-3 bottom-3 w-px" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
            <Selector
              id="fb-month-m"
              label="Month"
              displayValue={monthDisplay}
              options={monthOpts}
              onChange={(v) => update('month', v)}
              isOpen={openId === 'fb-month-m'}
              onOpen={() => openSelector('fb-month-m')}
              onClose={closeSelector}
            />
          </div>

          {/* Bottom row */}
          <div className="relative">
            {/* Top border */}
            <div className="absolute top-0 left-3 right-3 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
            <Selector
              id="fb-region-m"
              label="Place"
              displayValue={regionDisplay}
              options={regionOpts}
              onChange={(v) => update('region', v)}
              isOpen={openId === 'fb-region-m'}
              onOpen={() => openSelector('fb-region-m')}
              onClose={closeSelector}
            />
          </div>

          <div className="relative">
            {/* Top border */}
            <div className="absolute top-0 left-3 right-3 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
            {/* Left border */}
            <div className="absolute left-0 top-3 bottom-3 w-px" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
            <Selector
              id="fb-length-m"
              label="Length"
              displayValue={lengthDisplay}
              options={lengthOpts}
              onChange={(v) => update('length', v as LengthOption)}
              isOpen={openId === 'fb-length-m'}
              onOpen={() => openSelector('fb-length-m')}
              onClose={closeSelector}
            />
          </div>
        </div>

        {/* Search button full-width */}
        <div className="p-3 pt-0">
          <div className="h-px mx-1 mb-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
          <button
            type="button"
            onClick={handleSearch}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all"
            style={{
              background: '#E8D9B5',
              color: '#0b1f14',
              minHeight: '44px',
            }}
            aria-label={`Search ${matchCount} trails`}
          >
            <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            Search {matchCount} trails
          </button>
        </div>
      </div>
    </div>
  );
}
