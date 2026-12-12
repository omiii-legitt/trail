'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Shuffle, Pause, Play } from 'lucide-react';
import FilterBar from './FilterBar';
import TrailOfTheDay from './TrailOfTheDay';
import MysteryTrail from './MysteryTrail';
import type { TrailOfTheDayPhoto } from './TrailOfTheDay';
import type { MysteryTrailItem } from './MysteryTrail';

export interface CinematicHeroPhoto {
  image_url: string;
  image_thumb_url?: string | null;
  image_source_url?: string | null;
  image_credit?: string | null;
  image_license?: string | null;
  image_approved?: boolean | null;
  name: string;
  slug: string;
  state?: string;
  max_altitude?: number;
  difficulty?: string;
  description?: string;
  /** One-line "why it's famous" fact (hero_fact column, PHASE 4). */
  hero_fact?: string | null;
}

interface CinematicHeroProps {
  photos: CinematicHeroPhoto[];
  trailCount: number;
  /** Optional: index in the photos array to start the crossfade on. */
  startIndex?: number;
  /**
   * Optional: slug of the trail of the day. When set and present in the
   * photos array, the crossfade starts on that photo's index instead of 0.
   * The Trail of the Day slug is chosen client-side after mount, so
   * CinematicHero also tracks it internally via TrailOfTheDay's callback.
   */
  totdSlug?: string;
}

// ─── SVG Ridgeline fallback ──────────────────────────────────────────────────

function RidgelineFallback() {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: '#0b1f14' }}
      aria-hidden="true"
    >
      <svg
        className="ridgeline-svg absolute inset-0 w-full h-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Mountain ridgeline illustration"
      >
        {/* Sky gradient */}
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1f14" />
            <stop offset="60%" stopColor="#0f2d1c" />
            <stop offset="100%" stopColor="#122819" />
          </linearGradient>
          <linearGradient id="ridge1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#143d22" />
            <stop offset="100%" stopColor="#0d2b18" />
          </linearGradient>
          <linearGradient id="ridge2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#166534" />
            <stop offset="100%" stopColor="#104d27" />
          </linearGradient>
          <linearGradient id="ridge3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#0d4e24" />
          </linearGradient>
          <linearGradient id="ridge4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#0b3d1f" />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#sky)" />
        {/* Far ridge — deepest */}
        <path
          d="M0 520 L60 490 L130 460 L200 480 L280 440 L360 400 L440 420 L510 390 L580 370 L640 390 L710 360 L790 340 L870 360 L940 330 L1010 310 L1080 330 L1150 300 L1230 320 L1310 290 L1380 310 L1440 300 L1440 900 L0 900 Z"
          fill="url(#ridge1)"
          opacity="0.9"
        />
        {/* Mid ridge */}
        <path
          d="M0 600 L80 570 L160 550 L240 580 L320 540 L410 510 L480 530 L550 500 L630 520 L700 490 L780 470 L850 490 L930 460 L1010 480 L1090 450 L1160 470 L1250 440 L1330 460 L1440 440 L1440 900 L0 900 Z"
          fill="url(#ridge2)"
          opacity="0.9"
        />
        {/* Foreground ridge */}
        <path
          d="M0 680 L100 650 L200 670 L310 640 L400 660 L500 630 L600 650 L700 620 L800 640 L900 610 L1000 630 L1100 600 L1200 620 L1310 590 L1440 610 L1440 900 L0 900 Z"
          fill="url(#ridge3)"
          opacity="0.95"
        />
        {/* Closest ridge */}
        <path
          d="M0 780 L120 760 L250 770 L380 750 L500 760 L620 745 L740 755 L860 740 L980 752 L1100 738 L1220 748 L1340 735 L1440 742 L1440 900 L0 900 Z"
          fill="url(#ridge4)"
        />
      </svg>
    </div>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export default function CinematicHero({ photos: rawPhotos, trailCount, startIndex, totdSlug }: CinematicHeroProps) {
  // Only show photos that are explicitly approved
  const photos = rawPhotos.filter((p) => p.image_approved === true);
  const hasEnoughPhotos = photos.length >= 2;

  // Determine initial index: startIndex (clamped) or 0
  const initialIdx =
    startIndex != null && startIndex >= 0 && startIndex < photos.length
      ? startIndex
      : 0;

  const [activeIdx, setActiveIdx] = useState(initialIdx);
  const [paused, setPaused] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [mysteryOpen, setMysteryOpen] = useState(false);
  const [failedSlugs, setFailedSlugs] = useState<Set<string>>(new Set());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Detect reduced motion on client only (avoids hydration mismatch).
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReduced(mq.matches);
    queueMicrotask(sync);
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Crossfade timer
  useEffect(() => {
    if (!hasEnoughPhotos || prefersReduced || paused) return;
    timerRef.current = setInterval(() => {
      setActiveIdx((i) => (i + 1) % Math.max(photos.length, 1));
    }, 9000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [hasEnoughPhotos, prefersReduced, paused, photos.length]);

  // Trail of the Day: an explicit prop wins; otherwise use the slug reported
  // by TrailOfTheDay after mount. Start the crossfade on that photo's index.
  const [internalTotdSlug, setInternalTotdSlug] = useState<string | null>(null);
  const effectiveTotdSlug = totdSlug ?? internalTotdSlug;
  const totdPhotoIndex = effectiveTotdSlug
    ? photos.findIndex((p) => p.slug === effectiveTotdSlug)
    : -1;

  // Derive the visible photo without setState-in-effect: `activeIdx` counts
  // crossfade steps from `initialIdx`; the TOTD index (when known) becomes
  // the slideshow's starting photo.
  const photoCount = Math.max(photos.length, 1);
  const stepsTaken = (activeIdx - initialIdx + photoCount) % photoCount;
  const startIdx = totdPhotoIndex >= 0 ? totdPhotoIndex : initialIdx;
  const displayIdx = (startIdx + stepsTaken) % photoCount;

  const currentPhoto = photos[displayIdx] ?? null;

  // Build TrailOfTheDay-compatible photo list (photos have all fields already)
  const totdPhotos: TrailOfTheDayPhoto[] = photos.map((p) => ({
    image_url: p.image_url,
    imageApproved: p.image_approved === true,
    name: p.name,
    slug: p.slug,
    state: p.state,
    max_altitude: p.max_altitude,
    difficulty: p.difficulty,
    description: p.description,
    heroFact: p.hero_fact ?? undefined,
  }));

  // Build MysteryTrail-compatible list from the same photos
  const mysteryTrails: MysteryTrailItem[] = photos.map((p) => ({
    image_url: p.image_url,
    name: p.name,
    slug: p.slug,
    state: p.state,
    max_altitude: p.max_altitude,
    difficulty: p.difficulty,
    description: p.description,
  }));

  return (
    // Negative top margin pulls the section up behind the sticky navbar (h-16 = 4rem).
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: '100dvh', marginTop: '-4rem' }}
      aria-label="Hero — walk somewhere unforgettable"
    >
      {/* Background */}
      {hasEnoughPhotos ? (
        <div className="absolute inset-0" aria-hidden="true">
          {photos.map((photo, idx) => (
            <div
              key={photo.slug}
              className="absolute inset-0"
              style={{
                opacity: idx === displayIdx ? 1 : 0,
                transition: prefersReduced ? 'none' : 'opacity 1.4s ease-in-out',
                zIndex: idx === displayIdx ? 1 : 0,
              }}
            >
              {!failedSlugs.has(photo.slug) && (
                <Image
                  src={photo.image_url}
                  alt=""
                  fill
                  sizes="100vw"
                  className={[
                    'object-cover',
                    !prefersReduced && idx === displayIdx ? 'hero-ken-burns' : '',
                  ].filter(Boolean).join(' ')}
                  priority={idx === 0}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  aria-hidden="true"
                  onError={() => {
                    setFailedSlugs((prev) => {
                      const next = new Set(prev);
                      next.add(photo.slug);
                      return next;
                    });
                  }}
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <RidgelineFallback />
      )}

      {/* Overlay: dark from top ~25% and from bottom ~70%, plus forest-green tint */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,15,8,0.65) 0%, rgba(5,15,8,0.10) 25%, rgba(5,15,8,0.10) 30%, rgba(5,15,8,0.72) 70%, rgba(5,15,8,0.88) 100%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
      {/* Faint forest-green colour tint */}
      <div
        className="absolute inset-0 z-10"
        style={{ background: 'rgba(11,31,20,0.18)', pointerEvents: 'none' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-end h-full" style={{ minHeight: '100dvh' }}>
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 pb-16 md:pb-24">
          {/* Headline */}
          <h1
            className="cinematic-headline font-bold text-white leading-none tracking-tight mb-4"
            style={{
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              maxWidth: '14ch',
              lineHeight: 1.05,
              textShadow: '0 2px 20px rgba(0,0,0,0.5)',
            }}
          >
            Walk somewhere unforgettable.
          </h1>

          {/* Subline */}
          <p
            className="mb-8 leading-relaxed"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'rgba(255,255,255,0.80)',
              maxWidth: '56ch',
              textShadow: '0 1px 8px rgba(0,0,0,0.4)',
              textWrap: 'balance',
            } as React.CSSProperties}
          >
            {trailCount} trails across India and Nepal, from Sahyadri forts to Himalayan passes.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            {/* Primary */}
            <Link
              href="/explore"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{
                background: '#E8D9B5',
                color: '#0b1f14',
                minHeight: '44px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
              }}
            >
              Explore trails
            </Link>

            {/* Mystery trail button */}
            <button
              onClick={() => setMysteryOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{
                color: 'rgba(255,255,255,0.85)',
                border: '1.5px solid rgba(255,255,255,0.35)',
                minHeight: '44px',
                background: 'rgba(255,255,255,0.08)',
              }}
              aria-label="Mystery trail"
            >
              <Shuffle className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              Mystery trail
            </button>
          </div>

          {/* Filter bar + Trail of the Day card row */}
          <div className="flex items-end gap-4">
            {/* Filter bar — grows to fill available width */}
            <div className="flex-1 min-w-0">
              <FilterBar />
            </div>

            {/* Trail of the Day card — desktop only, right of filter bar */}
            {totdPhotos.length > 0 && (
              <div className="hidden lg:block flex-shrink-0" style={{ maxWidth: '320px' }}>
                <TrailOfTheDay photos={totdPhotos} onTotdPick={setInternalTotdSlug} />
              </div>
            )}
          </div>

          {/* Trail of the Day chip — mobile/tablet only, in normal flow below the filter bar */}
          {totdPhotos.length > 0 && (
            <div className="lg:hidden mt-4">
              <TrailOfTheDay photos={totdPhotos} onTotdPick={setInternalTotdSlug} />
            </div>
          )}
        </div>
      </div>

      {/* Pause / play button (only when crossfade is active) */}
      {hasEnoughPhotos && !prefersReduced && (
        <button
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          className="absolute bottom-6 right-20 z-30 flex items-center justify-center rounded-full transition-all"
          style={{
            width: '44px',
            height: '44px',
            background: 'rgba(0,0,0,0.35)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.8)',
          }}
        >
          {paused
            ? <Play className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            : <Pause className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
          }
        </button>
      )}

      {/* Photo credit — bottom right */}
      {currentPhoto?.image_source_url && (
        <a
          href={currentPhoto.image_source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-6 right-4 z-30 text-xs transition-colors"
          style={{ color: 'rgba(255,255,255,0.45)' }}
          aria-label={`Photo credit: ${currentPhoto.image_credit ?? currentPhoto.name}`}
        >
          Photo: {currentPhoto.image_credit ?? ''}
          {currentPhoto.image_credit && currentPhoto.image_license
            ? `, ${currentPhoto.image_license}`
            : currentPhoto.image_license ?? ''}
          {currentPhoto.image_credit || currentPhoto.image_license ? ', via Wikimedia Commons' : 'Photo via Wikimedia Commons'}
        </a>
      )}

      {/* Mystery trail dialog */}
      <MysteryTrail
        trails={mysteryTrails}
        open={mysteryOpen}
        onClose={() => setMysteryOpen(false)}
      />
    </section>
  );
}
