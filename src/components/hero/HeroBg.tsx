'use client';

import React, { useEffect, useReducer, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface HeroPhoto {
  imageUrl: string;
  name: string;
  region: string;
  slug: string;
  maxAltitudeM: number;
  imageCredit?: string | null;
  imageLicense?: string | null;
  imageSourceUrl?: string | null;
}

interface HeroBgProps {
  photos: HeroPhoto[];
}

export default function HeroBg({ photos }: HeroBgProps) {
  const [activeIdx, cycleIdx] = useReducer(
    (current: number) => (current + 1) % photos.length,
    0,
  );
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Check reduced motion preference
  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  useEffect(() => {
    if (prefersReducedMotion || photos.length <= 1) return;
    timerRef.current = setInterval(cycleIdx, 8000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [photos.length, prefersReducedMotion]);

  if (photos.length === 0) {
    // Fallback: deep green gradient
    return (
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(135deg, #0d2419 0%, #1a4731 40%, #2d6a4f 70%, #1a3d2b 100%)',
        }}
        aria-hidden="true"
      />
    );
  }

  const currentPhoto = photos[activeIdx];

  return (
    <>
      {/* Background images */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {photos.map((photo, idx) => (
          <div
            key={photo.imageUrl}
            className="absolute inset-0"
            style={{
              opacity: idx === activeIdx ? 1 : 0,
              transition: prefersReducedMotion ? 'none' : 'opacity 1.2s ease-in-out',
              zIndex: idx === activeIdx ? 1 : 0,
            }}
          >
            <Image
              src={photo.imageUrl}
              alt=""
              fill
              sizes="100vw"
              className={[
                'object-cover',
                // Slow Ken Burns scale — only on active, skip if reduced motion
                !prefersReducedMotion && idx === activeIdx ? 'hero-ken-burns' : '',
              ].join(' ')}
              priority={idx === 0}
              loading={idx === 0 ? 'eager' : 'lazy'}
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* Overlay gradient */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,26,15,0.45) 0%, rgba(10,26,15,0.60) 50%, rgba(10,26,15,0.78) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Caption */}
      {currentPhoto && (
        <div className="absolute bottom-4 left-4 z-20 max-w-xs">
          <Link
            href={`/trails/${currentPhoto.slug}`}
            className="block text-xs text-white/70 hover:text-white transition-colors leading-snug"
            aria-label={`View ${currentPhoto.name} trail`}
          >
            <span className="font-medium">{currentPhoto.name}</span>
            {currentPhoto.region && (
              <span className="text-white/50"> · {currentPhoto.region}</span>
            )}
            {currentPhoto.maxAltitudeM > 0 && (
              <span className="text-white/50"> · {currentPhoto.maxAltitudeM.toLocaleString()}m</span>
            )}
          </Link>
          {currentPhoto.imageCredit && currentPhoto.imageSourceUrl && (
            <a
              href={currentPhoto.imageSourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-white/40 hover:text-white/70 transition-colors mt-0.5"
              aria-label={`Photo credit: ${currentPhoto.imageCredit}`}
            >
              Photo: {currentPhoto.imageCredit}
              {currentPhoto.imageLicense ? `, ${currentPhoto.imageLicense}` : ''}
              {', via Wikimedia Commons'}
            </a>
          )}
        </div>
      )}
    </>
  );
}
