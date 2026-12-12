'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TrailOfTheDayPhoto {
  image_url: string;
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
      return '#22c55e'; // green-500
    case 'Moderate':
      return '#eab308'; // yellow-500
    case 'Hard':
      return '#f97316'; // orange-500
    case 'Expert':
      return '#ef4444'; // red-500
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

    const duration = 1200; // ms
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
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

  return (
    <span ref={cardRef}>
      {finalValue.toLocaleString('en-IN')} m
    </span>
  );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export default function TrailOfTheDay({ photos }: TrailOfTheDayProps) {
  // Deterministic selection: same result all day, computed once on mount.
  // Using useState initializer avoids calling Date.now() during every render
  // while still being deterministic per calendar day.
  const [trail] = useState<TrailOfTheDayPhoto | null>(() => {
    if (!photos.length) return null;
    const dateIndex = Math.floor(Date.now() / 86400000);
    return photos[dateIndex % photos.length] ?? null;
  });

  if (!trail) return null;

  const twoLineDescription = trail.description ?? '';

  return (
    <Link
      href={`/trails/${trail.slug}`}
      className="trail-of-the-day-card"
      aria-label={`Trail of the day: ${trail.name}`}
      style={{
        position: 'absolute',
        bottom: '5rem',
        left: '1.5rem',
        zIndex: 30,
        display: 'block',
        maxWidth: '17rem',
        padding: '0.875rem 1rem',
        borderRadius: '0.75rem',
        background: 'rgba(11,31,20,0.72)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.12)',
        textDecoration: 'none',
        color: 'inherit',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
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

      {/* Altitude + Difficulty dot */}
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

      {/* 2-line description teaser */}
      {twoLineDescription && (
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
          {twoLineDescription}
        </p>
      )}
    </Link>
  );
}
