'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, ChevronRight } from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TrailOfTheDayPhoto {
  image_url: string;
  imageApproved?: boolean;
  name: string;
  slug: string;
  state?: string;
  max_altitude?: number;
  difficulty?: string;
  description?: string;
  /** One-line "why it's famous" fact (hero_fact column, PHASE 4). */
  heroFact?: string;
}

interface TrailOfTheDayProps {
  photos: TrailOfTheDayPhoto[];
  /** Notifies the parent (CinematicHero) of the resolved TOTD slug. */
  onTotdPick?: (slug: string | null) => void;
}

// ---------------------------------------------------------------------------
// Difficulty dot colour
// ---------------------------------------------------------------------------

function difficultyColor(difficulty?: string): string {
  switch (difficulty) {
    case 'Easy':
      return '#22c55e';
    case 'Moderate':
      return '#eab308';
    case 'Hard':
      return '#f97316';
    case 'Expert':
      return '#ef4444';
    default:
      return 'rgba(255,255,255,0.4)';
  }
}

// ---------------------------------------------------------------------------
// Count-up hook
// ---------------------------------------------------------------------------

function useCountUp(target: number, active: boolean): number {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active || target === 0) {
      queueMicrotask(() => setCount(target));
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, active]);

  return count;
}

// ---------------------------------------------------------------------------
// Altitude display sub-component
// ---------------------------------------------------------------------------

function AltitudeDisplay({ altitude }: { altitude: number }) {
  const cardRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    queueMicrotask(() => setPrefersReduced(mq.matches));
    mq.addEventListener('change', (e) => setPrefersReduced(e.matches));
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const animated = inView && !prefersReduced;
  const displayValue = useCountUp(altitude, animated);
  const finalValue = animated ? displayValue : altitude;

  return <span ref={cardRef}>{finalValue.toLocaleString('en-IN')} m</span>;
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'totd-dismissed';
const SLUG_STORAGE_KEY = 'totd-slug';

/** Minimal storage surface so tests can inject an in-memory session store. */
export interface TotdStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/**
 * Phase 3 pick: random per visitor, stable for the session.
 * - Pool = trails whose photo is approved (imageApproved === true).
 * - If sessionStorage already holds 'totd-slug' and that slug is still in the
 *   approved pool, reuse it (stable within the session).
 * - Otherwise pick randomly, persist the slug, and return it.
 * - Returns null when the pool has no approved photo.
 */
export function resolveTotdSlug(
  photos: TrailOfTheDayPhoto[],
  storage?: TotdStorage | null,
  rng: () => number = Math.random,
): string | null {
  const pool = photos.filter((p) => p.imageApproved === true && Boolean(p.slug));
  if (pool.length === 0) return null;

  let stored: string | null = null;
  try {
    stored = storage ? storage.getItem(SLUG_STORAGE_KEY) : null;
  } catch {
    stored = null;
  }
  if (stored) {
    const match = pool.find((p) => p.slug === stored);
    if (match) return stored;
  }

  const picked = pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))];
  try {
    storage?.setItem(SLUG_STORAGE_KEY, picked.slug);
  } catch {
    // sessionStorage unavailable; keep the in-memory pick only
  }
  return picked.slug;
}

export default function TrailOfTheDay({ photos, onTotdPick }: TrailOfTheDayProps) {
  // Server render shows nothing (no hydration mismatch); the trail is chosen
  // randomly after mount and persisted in sessionStorage for the session.
  const [slug, setSlug] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState<boolean | null>(null);
  const [fadingOut, setFadingOut] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  // Keep the latest props in refs so the resolve effect can run exactly once.
  // These sync effects are declared before the resolve effect so the refs are
  // up to date when it runs.
  const photosRef = useRef(photos);
  const onPickRef = useRef(onTotdPick);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);
  useEffect(() => {
    onPickRef.current = onTotdPick;
  }, [onTotdPick]);

  // Define dismiss before effects that reference it
  const dismiss = useCallback(() => {
    setFadingOut(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // sessionStorage unavailable; dismiss in-memory only
    }
    setTimeout(() => setDismissed(true), 300);
  }, []);

  useEffect(() => {
    let picked: string | null = null;
    try {
      picked = resolveTotdSlug(photosRef.current, sessionStorage);
    } catch {
      picked = null;
    }
    setSlug(picked);
    onPickRef.current?.(picked);

    let isDismissed = false;
    try {
      isDismissed = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      isDismissed = false;
    }
    setDismissed(isDismissed);
  }, []);

  // Fade the card in on the frame after it first renders (opacity 0 → 1).
  useEffect(() => {
    if (!slug || dismissed) return;
    const id = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(id);
  }, [slug, dismissed]);

  // Only show trails whose photo is approved
  const trail =
    slug !== null
      ? photos.find((p) => p.slug === slug && p.imageApproved === true) ?? null
      : null;

  // Hero fact first (PHASE 4); fall back to the first complete sentence of description.
  // Never truncate with "…" — either show the full fact or the first complete sentence.
  const teaser = (() => {
    if (!trail) return undefined;
    if (trail.heroFact) return trail.heroFact;
    if (!trail.description) return undefined;
    // Extract first complete sentence (ends with . ! or ?)
    const sentenceEnd = trail.description.search(/[.!?]/);
    if (sentenceEnd === -1) {
      // No sentence boundary — show up to 100 chars if short enough, otherwise skip
      return trail.description.length <= 120 ? trail.description : undefined;
    }
    return trail.description.slice(0, sentenceEnd + 1);
  })();

  // Esc key dismissal when focus is inside the card
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (cardRef.current && cardRef.current.contains(document.activeElement)) {
        dismiss();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  });

  if (!trail) return null;
  if (dismissed === null) return null;
  if (dismissed) return null;

  const handleCloseClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dismiss();
  };

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Desktop card: bottom-right of hero (≥1024px)                       */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={cardRef}
        className="trail-of-the-day-card hidden lg:block"
        style={{
          maxWidth: '320px',
          width: '100%',
          borderRadius: '0.75rem',
          background: 'rgba(11,31,20,0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
          opacity: fadingOut || !mounted ? 0 : 1,
          transition: 'opacity 300ms ease',
        }}
      >
        {/* Close button — no circle background, 44px tap area */}
        <button
          onClick={handleCloseClick}
          aria-label="Dismiss trail of the day"
          style={{
            position: 'absolute',
            top: '0.25rem',
            right: '0.25rem',
            width: '44px',
            height: '44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '0.375rem',
            background: 'transparent',
            border: 'none',
            color: 'rgba(255,255,255,0.55)',
            cursor: 'pointer',
            zIndex: 1,
            outline: 'none',
          }}
          onFocus={(e) => {
            (e.currentTarget as HTMLElement).style.outline = '2px solid #E8D9B5';
          }}
          onBlur={(e) => {
            (e.currentTarget as HTMLElement).style.outline = 'none';
          }}
        >
          <X className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
        </button>

        {/* Card body links to trail page */}
        <Link
          href={`/trails/${trail.slug}`}
          aria-label={`Trail of the day: ${trail.name}`}
          style={{
            display: 'block',
            padding: '0.875rem 3rem 0.875rem 1rem',
            textDecoration: 'none',
            color: 'inherit',
          }}
        >
          {/* Label */}
          <p
            style={{
              fontSize: '0.65rem',
              fontVariant: 'small-caps',
              letterSpacing: '0.08em',
              color: '#E8D9B5',
              margin: '0 0 0.3rem 0',
              textTransform: 'uppercase',
            }}
          >
            Trail of the day
          </p>

          {/* Name */}
          <p
            style={{
              fontSize: '0.95rem',
              fontWeight: 700,
              color: '#ffffff',
              margin: '0 0 0.1rem 0',
              lineHeight: 1.2,
            }}
          >
            {trail.name}
          </p>

          {/* State */}
          {trail.state && (
            <p
              style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.75)',
                margin: '0 0 0.4rem 0',
              }}
            >
              {trail.state}
            </p>
          )}

          {/* Altitude + Difficulty */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginBottom: '0.4rem',
            }}
          >
            {trail.max_altitude != null && (
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.80)' }}>
                ▲ <AltitudeDisplay altitude={trail.max_altitude} />
              </span>
            )}
            {trail.difficulty && (
              <span
                aria-label={trail.difficulty}
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: difficultyColor(trail.difficulty),
                  flexShrink: 0,
                }}
              />
            )}
            {trail.difficulty && (
              <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)' }}>
                {trail.difficulty}
              </span>
            )}
          </div>

          {/* Hero fact (PHASE 4) or description teaser */}
          {teaser && (
            <p
              style={{
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.65)',
                margin: 0,
                lineHeight: 1.45,
              }}
            >
              {teaser}
            </p>
          )}
        </Link>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Tablet / mobile chip: below filter bar (< 1024px)                  */}
      {/* Rendered in normal flow — the parent (CinematicHero) must place it */}
      {/* below the filter bar.                                               */}
      {/* ------------------------------------------------------------------ */}
      <div
        ref={cardRef}
        className="trail-of-the-day-chip lg:hidden"
        style={{
          opacity: fadingOut || !mounted ? 0 : 1,
          transition: 'opacity 300ms ease',
        }}
      >
        {/* Collapsed chip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 0.75rem',
            borderRadius: '999px',
            background: 'rgba(11,31,20,0.72)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 2px 12px rgba(0,0,0,0.25)',
            cursor: 'pointer',
            userSelect: 'none',
          }}
          onClick={() => setExpanded((v) => !v)}
          role="button"
          tabIndex={0}
          aria-expanded={expanded}
          aria-label={`Trail of the day: ${trail.name}. ${expanded ? 'Collapse' : 'Expand'}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setExpanded((v) => !v);
            }
          }}
        >
          <span
            style={{
              fontSize: '0.6rem',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#E8D9B5',
              whiteSpace: 'nowrap',
            }}
          >
            Trail of the day
          </span>
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              color: '#fff',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '140px',
            }}
          >
            {trail.name}
          </span>
          {trail.max_altitude != null && (
            <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap' }}>
              ▲ {trail.max_altitude.toLocaleString('en-IN')} m
            </span>
          )}
          <ChevronRight
            className="w-3.5 h-3.5 flex-shrink-0"
            style={{
              color: 'rgba(255,255,255,0.6)',
              transform: expanded ? 'rotate(90deg)' : 'none',
              transition: 'transform 150ms',
            }}
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </div>

        {/* Expanded panel */}
        {expanded && (
          <div
            style={{
              marginTop: '0.5rem',
              padding: '0.875rem 1rem',
              borderRadius: '0.75rem',
              background: 'rgba(11,31,20,0.90)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
              position: 'relative',
            }}
          >
            {/* Close button */}
            <button
              onClick={handleCloseClick}
              aria-label="Dismiss trail of the day"
              style={{
                position: 'absolute',
                top: '0.5rem',
                right: '0.5rem',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'rgba(255,255,255,0.7)',
                cursor: 'pointer',
              }}
            >
              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <Link
              href={`/trails/${trail.slug}`}
              style={{ display: 'block', textDecoration: 'none', color: 'inherit', paddingRight: '2.5rem' }}
              aria-label={`View trail: ${trail.name}`}
            >
              <p
                style={{
                  fontSize: '0.65rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#E8D9B5',
                  margin: '0 0 0.3rem 0',
                }}
              >
                Trail of the day
              </p>
              <p style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', margin: '0 0 0.1rem 0', lineHeight: 1.2 }}>
                {trail.name}
              </p>
              {trail.state && (
                <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', margin: '0 0 0.4rem 0' }}>
                  {trail.state}
                </p>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {trail.max_altitude != null && (
                  <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.80)' }}>
                    ▲ {trail.max_altitude.toLocaleString('en-IN')} m
                  </span>
                )}
                {trail.difficulty && (
                  <>
                    <span
                      style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: difficultyColor(trail.difficulty), flexShrink: 0 }}
                      aria-hidden="true"
                    />
                    <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)' }}>{trail.difficulty}</span>
                  </>
                )}
              </div>
              {teaser && (
                <p
                  style={{
                    fontSize: '0.72rem',
                    color: 'rgba(255,255,255,0.65)',
                    margin: '0.4rem 0 0 0',
                    lineHeight: 1.45,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {teaser}
                </p>
              )}
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
