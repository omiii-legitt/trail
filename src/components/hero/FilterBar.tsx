'use client';

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import ReactDOM from 'react-dom';
import { useRouter } from 'next/navigation';
import { ChevronDown, Search, Check } from 'lucide-react';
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

// Pre-compute regions with counts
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
// Compute live matching trail count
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
// Portal panel — rendered into document.body, positioned via getBoundingClientRect
// ---------------------------------------------------------------------------

interface PortalPanelProps {
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  id: string;
  label: string;
  displayValue: string;
  options: Array<{ value: string; label: string; detail?: string }>;
  onSelect: (v: string) => void;
  onClose: () => void;
  isMobile: boolean;
}

function PortalPanel({
  triggerRef,
  id,
  label,
  displayValue,
  options,
  onSelect,
  onClose,
  isMobile,
}: PortalPanelProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);

  // Compute position from trigger rect
  const reposition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const panelHeight = Math.min(320, window.innerHeight * 0.7);
    const spaceBelow = window.innerHeight - rect.bottom;
    let top: number;
    if (spaceBelow < panelHeight + 8 && rect.top > panelHeight + 8) {
      // Flip above
      top = rect.top - panelHeight - 8;
    } else {
      top = rect.bottom + 8;
    }
    setPos({
      top,
      left: rect.left,
      width: Math.max(rect.width, 200),
    });
  }, [triggerRef]);

  useEffect(() => {
    reposition();
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    return () => {
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
    };
  }, [reposition]);

  // Focus first option on open
  useEffect(() => {
    const first = listRef.current?.querySelector<HTMLElement>('[role="option"]');
    if (first) first.focus();
  }, []);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current && panelRef.current.contains(target)) return;
      if (triggerRef.current && triggerRef.current.contains(target)) return;
      onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose, triggerRef]);

  // Keyboard: Esc / Tab close; arrows navigate
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        triggerRef.current?.focus();
      } else if (e.key === 'Tab') {
        onClose();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose, triggerRef]);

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
    }
  };

  const select = (val: string) => {
    onSelect(val);
    onClose();
    triggerRef.current?.focus();
  };

  // Mobile: bottom sheet
  if (isMobile) {
    return ReactDOM.createPortal(
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          background: 'rgba(0,0,0,0.5)',
        }}
        onClick={onClose}
        role="presentation"
      >
        <div
          ref={panelRef}
          style={{
            borderRadius: '1rem 1rem 0 0',
            background: 'rgba(11,31,20,0.98)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            maxHeight: '70vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          }}
          onClick={(e) => e.stopPropagation()}
          role="presentation"
        >
          {/* Drag handle */}
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '0.75rem', paddingBottom: '0.25rem' }}>
            <div style={{ width: '2.5rem', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.3)' }} />
          </div>
          <p
            style={{
              textAlign: 'center',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              padding: '0.5rem',
              color: 'rgba(232,217,181,0.7)',
              margin: 0,
            }}
          >
            {label}
          </p>
          <ul
            ref={listRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-label={label}
            style={{ overflowY: 'auto', flex: 1 }}
            onKeyDown={handleListKeyDown}
          >
            {options.map((opt) => {
              const isSelected = opt.label === displayValue || opt.value === displayValue;
              return (
                <li
                  key={opt.value}
                  id={`${id}-opt-${opt.value}`}
                  role="option"
                  aria-selected={isSelected}
                  tabIndex={0}
                  onClick={() => select(opt.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(opt.value); }
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    padding: '0 1.5rem',
                    minHeight: '44px',
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    outline: 'none',
                    color: isSelected ? '#fff' : 'rgba(255,255,255,0.8)',
                    background: isSelected ? 'rgba(22,101,52,0.5)' : 'transparent',
                  }}
                  onMouseEnter={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
                  onMouseLeave={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  onFocus={(e) => { (e.currentTarget as HTMLElement).style.outline = '2px solid #E8D9B5'; (e.currentTarget as HTMLElement).style.outlineOffset = '-2px'; }}
                  onBlur={(e) => { (e.currentTarget as HTMLElement).style.outline = 'none'; }}
                >
                  <span>{opt.label}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {opt.detail && <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>{opt.detail}</span>}
                    {isSelected && <Check className="w-4 h-4 flex-shrink-0" style={{ color: '#E8D9B5' }} strokeWidth={1.5} aria-hidden="true" />}
                  </span>
                </li>
              );
            })}
          </ul>
          {/* Done button */}
          <div style={{ padding: '1rem', flexShrink: 0 }}>
            <button
              onClick={onClose}
              style={{
                width: '100%',
                minHeight: '44px',
                borderRadius: '0.75rem',
                background: '#E8D9B5',
                color: '#0b1f14',
                fontWeight: 700,
                fontSize: '0.875rem',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Done
            </button>
          </div>
        </div>
      </div>,
      document.body,
    );
  }

  // Desktop: positioned panel
  if (!pos) return null;

  return ReactDOM.createPortal(
    <div
      ref={panelRef}
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        minWidth: pos.width,
        maxWidth: '320px',
        maxHeight: '320px',
        overflowY: 'auto',
        zIndex: 9999,
        borderRadius: '0.75rem',
        background: 'rgba(11,31,20,0.95)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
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
        style={{ margin: 0, padding: 0, listStyle: 'none' }}
      >
        {options.map((opt) => {
          const isSelected = opt.label === displayValue || opt.value === displayValue;
          return (
            <li
              key={opt.value}
              id={`${id}-opt-${opt.value}`}
              role="option"
              aria-selected={isSelected}
              tabIndex={0}
              onClick={() => select(opt.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(opt.value); }
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
                padding: '0 1rem',
                minHeight: '44px',
                fontSize: '0.875rem',
                cursor: 'pointer',
                outline: 'none',
                color: isSelected ? '#fff' : 'rgba(255,255,255,0.8)',
                background: isSelected ? 'rgba(22,101,52,0.5)' : 'transparent',
                transition: 'background 100ms',
              }}
              onMouseEnter={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={(e) => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = isSelected ? 'rgba(22,101,52,0.5)' : 'transparent'; }}
              onFocus={(e) => { (e.currentTarget as HTMLElement).style.outline = '2px solid #E8D9B5'; (e.currentTarget as HTMLElement).style.outlineOffset = '-2px'; }}
              onBlur={(e) => { (e.currentTarget as HTMLElement).style.outline = 'none'; }}
            >
              <span>{opt.label}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {opt.detail && <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)' }}>{opt.detail}</span>}
                {isSelected && <Check className="w-4 h-4 flex-shrink-0" style={{ color: '#E8D9B5' }} strokeWidth={1.5} aria-hidden="true" />}
              </span>
            </li>
          );
        })}
      </ul>
    </div>,
    document.body,
  );
}

// ---------------------------------------------------------------------------
// Selector: trigger button + portal panel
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
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    queueMicrotask(() => {
      setMounted(true);
      check();
    });
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="relative h-full flex-1 min-w-0">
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
        style={{ minHeight: '44px', pointerEvents: 'auto' }}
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

      {mounted && isOpen && (
        <PortalPanel
          triggerRef={triggerRef}
          id={id}
          label={label}
          displayValue={displayValue}
          options={options}
          onSelect={onChange}
          onClose={onClose}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// FilterBar
// ---------------------------------------------------------------------------

export default function FilterBar() {
  const router = useRouter();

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

  const diffDisplay = state.difficulty === 'Any' ? 'Any' : state.difficulty;
  const monthDisplay = state.month === 'Any' ? 'Any' : state.month;
  const regionDisplay = state.region === 'Any' ? 'Anywhere' : state.region;
  const lengthDisplay = LENGTH_OPTIONS.find((o) => o.value === state.length)?.label ?? 'Any';

  return (
    <div
      className="w-full"
      style={{ maxWidth: '900px' }}
      role="search"
      aria-label="Filter trails"
    >
      {/* Desktop layout */}
      <div
        className="hidden md:flex items-stretch rounded-2xl"
        style={{
          background: 'rgba(11,31,20,0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          pointerEvents: 'auto',
          position: 'relative',
          zIndex: 25,
          // No overflow-hidden — that was clipping the panels
        }}
      >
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
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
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
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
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
        <div className="w-px self-stretch my-3" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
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
          aria-label={state.month !== 'Any' ? `Search ${matchCount} trails in ${state.month}` : `Search ${matchCount} trails`}
        >
          <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          {state.month !== 'Any' ? `Search ${matchCount} trails in ${state.month}` : `Search ${matchCount} trails`}
        </button>
      </div>

      {/* Mobile layout */}
      <div
        className="md:hidden rounded-2xl"
        style={{
          background: 'rgba(11,31,20,0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.18)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          pointerEvents: 'auto',
          position: 'relative',
          zIndex: 25,
          // No overflow-hidden here either
        }}
      >
        <div className="grid grid-cols-2">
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
          <div className="relative">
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
          <div className="relative">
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
            <div className="absolute top-0 left-3 right-3 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} aria-hidden="true" />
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
            aria-label={state.month !== 'Any' ? `Search ${matchCount} trails in ${state.month}` : `Search ${matchCount} trails`}
          >
            <Search className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            {state.month !== 'Any' ? `Search ${matchCount} trails in ${state.month}` : `Search ${matchCount} trails`}
          </button>
        </div>
      </div>
    </div>
  );
}
