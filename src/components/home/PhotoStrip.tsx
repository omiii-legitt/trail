'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface PhotoStripTrail {
  image_url?: string;
  imageApproved?: boolean;
  name: string;
  slug: string;
  state?: string;
  max_altitude?: number;
  days?: number;
  difficulty?: string;
  best_months?: number[];
}

interface PhotoStripProps {
  trails: PhotoStripTrail[];
  currentMonth: number; // 1-12
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const MONTH_NAMES = [
  '', // index 0 unused
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

function difficultyColor(difficulty?: string): string {
  switch (difficulty) {
    case 'Easy':     return '#22c55e';
    case 'Moderate': return '#eab308';
    case 'Hard':     return '#f97316';
    case 'Expert':   return '#ef4444';
    default:         return 'rgba(255,255,255,0.4)';
  }
}

// SVG mountain ridgeline used as fallback when trail has no photo
function RidgeMini() {
  return (
    <svg
      viewBox="0 0 320 426"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Mountain ridgeline illustration"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="psBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1f14" />
          <stop offset="100%" stopColor="#122819" />
        </linearGradient>
        <linearGradient id="psR1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#143d22" />
          <stop offset="100%" stopColor="#0d2b18" />
        </linearGradient>
        <linearGradient id="psR2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#166534" />
          <stop offset="100%" stopColor="#104d27" />
        </linearGradient>
        <linearGradient id="psR3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#0d4e24" />
        </linearGradient>
      </defs>
      <rect width="320" height="426" fill="url(#psBg)" />
      <path
        d="M0 220 L50 195 L110 175 L160 190 L215 165 L265 145 L320 160 L320 426 L0 426 Z"
        fill="url(#psR1)"
      />
      <path
        d="M0 280 L60 255 L130 240 L190 258 L250 235 L320 248 L320 426 L0 426 Z"
        fill="url(#psR2)"
      />
      <path
        d="M0 340 L80 318 L170 325 L250 310 L320 320 L320 426 L0 426 Z"
        fill="url(#psR3)"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Individual card
// ---------------------------------------------------------------------------

interface CardProps {
  trail: PhotoStripTrail;
}

function PhotoCard({ trail }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const colorized = inView || hovered || focused;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Link
      href={`/trails/${trail.slug}`}
      className="photo-strip-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      aria-label={trail.name}
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        borderRadius: '1rem',
        overflow: 'hidden',
        position: 'relative',
        aspectRatio: '3 / 4',
        flexShrink: 0,
        // Mobile: fixed width; desktop overrides via grid
        width: '14rem',
        scrollSnapAlign: 'start',
        // Scale on hover, no layout shift
        transform: hovered ? 'scale(1.03)' : 'scale(1)',
        transition: 'transform 300ms ease',
        willChange: 'transform',
        // Minimum touch target height satisfied by aspect ratio + min width
        minHeight: '44px',
      }}
    >
      <div
        ref={cardRef}
        style={{
          position: 'absolute',
          inset: 0,
          filter: colorized ? 'none' : 'grayscale(1) brightness(0.8)',
          transition: 'filter 300ms ease',
        }}
      >
        {trail.image_url && trail.imageApproved === true && !imgFailed ? (
          <Image
            src={trail.image_url}
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
            aria-hidden="true"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <RidgeMini />
        )}
      </div>

      {/* Bottom gradient overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(5,15,8,0.90) 0%, rgba(5,15,8,0.55) 35%, transparent 65%)',
          zIndex: 1,
        }}
      />

      {/* Info */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '0.75rem 0.875rem',
          zIndex: 2,
        }}
      >
        {/* Trail name */}
        <p
          style={{
            margin: 0,
            fontWeight: 700,
            fontSize: '0.9rem',
            color: '#ffffff',
            lineHeight: 1.2,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {trail.name}
        </p>

        {/* State */}
        {trail.state && (
          <p
            style={{
              margin: '0.1rem 0 0.3rem 0',
              fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.75)',
            }}
          >
            {trail.state}
          </p>
        )}

        {/* Altitude + days + difficulty dot */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.35rem',
            marginTop: '0.25rem',
          }}
        >
          {trail.max_altitude != null && (
            <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.75)' }}>
              ▲ {trail.max_altitude.toLocaleString('en-IN')} m
            </span>
          )}
          {trail.days != null && (
            <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.65)' }}>
              · {trail.days}d
            </span>
          )}
          {trail.difficulty && (
            <>
              <span
                aria-label={trail.difficulty}
                style={{
                  display: 'inline-block',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: difficultyColor(trail.difficulty),
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.65)' }}>
                {trail.difficulty}
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

// ---------------------------------------------------------------------------
// Filtering logic (exported for testing)
// ---------------------------------------------------------------------------

/** Returns trails that have best_months including currentMonth and have image_url with imageApproved (or no filter on image). */
export function filterPhotoStripTrails(
  trails: PhotoStripTrail[],
  currentMonth: number,
): PhotoStripTrail[] {
  return trails.filter(
    (t) =>
      t.image_url &&
      t.imageApproved === true &&
      Array.isArray(t.best_months) &&
      t.best_months.includes(currentMonth),
  );
}

/** Same filter but also includes fallback trails without image_url (for < 3 case). */
export function filterPhotoStripTrailsWithFallback(
  trails: PhotoStripTrail[],
  currentMonth: number,
): PhotoStripTrail[] {
  const withPhoto = filterPhotoStripTrails(trails, currentMonth);
  if (withPhoto.length >= 3) return withPhoto;

  // Fewer than 3: include trails with matching month even without approved photo
  const withMonth = trails.filter(
    (t) =>
      Array.isArray(t.best_months) && t.best_months.includes(currentMonth),
  );
  // Pad with the approved-photo ones first, then no-photo / unapproved ones
  const extra = withMonth.filter((t) => !(t.image_url && t.imageApproved === true));
  return [...withPhoto, ...extra];
}

// ---------------------------------------------------------------------------
// PhotoStrip
// ---------------------------------------------------------------------------

export default function PhotoStrip({ trails, currentMonth }: PhotoStripProps) {
  const monthName = MONTH_NAMES[currentMonth] ?? '';

  // 1) Try trails with photo + matching month
  let candidates = filterPhotoStripTrails(trails, currentMonth);
  const totalCount = candidates.length;

  // 2) Fewer than 3: pad with month-matching trails without photo
  if (candidates.length < 3) {
    candidates = filterPhotoStripTrailsWithFallback(trails, currentMonth);
  }

  // 3) Cap at 8
  const display = candidates.slice(0, 8);

  if (display.length === 0) return null;

  return (
    <section
      aria-label={`Hikeable in ${monthName}`}
      style={{
        paddingTop: '3rem',
        paddingBottom: '3rem',
        background: 'var(--background)',
      }}
    >
      <style>{`
        @media (min-width: 768px) {
          .photo-strip-scroll {
            display: grid !important;
            grid-template-columns: repeat(4, 1fr);
            gap: 1rem;
            overflow-x: unset !important;
            padding-bottom: 0 !important;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .photo-strip-scroll {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }
        @media (min-width: 768px) {
          .photo-strip-card {
            width: 100% !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: '88rem', margin: '0 auto', paddingLeft: '1rem', paddingRight: '1rem' }}>
        {/* Header row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1.25rem',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
              fontWeight: 700,
              margin: 0,
              color: 'var(--foreground)',
              fontFamily: 'var(--font-display, inherit)',
            }}
          >
            Hikeable in {monthName}
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            <Link
              href={`/explore?month=${currentMonth}`}
              style={{
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--forest-600, #166534)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
              aria-label={`See all ${totalCount} trails hikeable in ${monthName}`}
            >
              See all {totalCount} &rarr;
            </Link>
            <Link
              href="/explore"
              style={{
                fontSize: '0.85rem',
                fontWeight: 500,
                color: 'var(--forest-600, #166534)',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Explore on the map &rarr;
            </Link>
          </div>
        </div>

        {/* Card row */}
        <div
          className="photo-strip-scroll"
          style={{
            display: 'flex',
            gap: '0.75rem',
            overflowX: 'scroll',
            scrollSnapType: 'x mandatory',
            paddingBottom: '0.5rem',
            // Hide scrollbar on WebKit
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {display.map((trail) => (
            <PhotoCard key={trail.slug} trail={trail} />
          ))}
        </div>
      </div>
    </section>
  );
}
