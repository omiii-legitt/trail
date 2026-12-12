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
}

interface TrailOfTheDayProps {
  photos: TrailOfTheDayPhoto[];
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

export default function TrailOfTheDay({ photos: rawPhotos }: TrailOfTheDayProps) {
  // Only show trails whose photo is approved
  const photos = rawPhotos.filter((p) => p.imageApproved === true);
  const [trail] = useState<TrailOfTheDayPhoto | null>(() => {
    if (!photos.length) return null;
    const dateIndex = Math.floor(Date.now() / 86400000);
    return photos[dateIndex % photos.length] ?? null;
  });

  const [dismissed, setDismissed] = useState<boolean | null>(null);
  const [fadingOut, setFadingOut] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  // Define dismiss before effects that reference it
  const dismiss = useCallback(() => {
    setFadingOut(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // sessionStorage unavailable; dismiss in-memory only
    }
    setTimeout(() => setDismissed(true), 200);
  }, []);

  useEffect(() => {
    try {
      const val = sessionStorage.getItem(STORAGE_KEY) === '1';
      queueMicrotask(() => setDismissed(val));
    } catch {
      queueMicrotask(() => setDismissed(false));
    }
  }, []);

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
          position: 'absolute',
          bottom: '5rem',
          right: '1.5rem',
          zIndex: 30,
          maxWidth: '360px',
          borderRadius: '0.75rem',
          background: 'rgba(11,31,20,0.72)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
          opacity: fadingOut ? 0 : 1,
          transition: 'opacity 200ms ease',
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
          <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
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

          {/* Description teaser */}
          {trail.description && (
            <p
              style={{
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.65)',
                margin: 0,
                lineHeight: 1.45,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {trail.description}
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
          opacity: fadingOut ? 0 : 1,
          transition: 'opacity 200ms ease',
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
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
