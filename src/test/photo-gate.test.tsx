/**
 * PHASE 2 / PHASE 6 - Photo quality gate.
 *
 * A photo renders ONLY when imageApproved === true (image_approved column).
 * Anything else — unapproved, missing flag, missing URL, or a failed load
 * (onError) — falls back to the mountain illustration so the browser's
 * broken-image icon is never shown.
 */
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, fireEvent, waitFor } from '@testing-library/react';

import TrailCard from '@/components/trail/TrailCard';
import PhotoStrip from '@/components/home/PhotoStrip';
import CinematicHero from '@/components/hero/CinematicHero';
import type { Trail } from '@/types/trail';
import type { PhotoStripTrail } from '@/components/home/PhotoStrip';
import type { CinematicHeroPhoto } from '@/components/hero/CinematicHero';

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const baseTrail: Trail = {
  slug: 'kedarkantha',
  name: 'Kedarkantha Peak',
  country: 'India',
  region: 'Uttarakhand',
  startCoords: [78.1, 31.1],
  route: { type: 'LineString', coordinates: [[78.1, 31.1], [78.2, 31.2]] },
  distanceKm: 12,
  elevationGainM: 1800,
  maxAltitudeM: 3800,
  durationDays: 6,
  difficulty: 'Moderate',
  bestMonths: ['December', 'January'],
  permitInfo: 'Forest permit required',
  nearestTown: 'Sankri',
  howToReach: 'Drive from Dehradun',
  safetyNotes: ['Carry warm layers'],
  highlights: ['360 panorama'],
  tags: ['snow', 'peak', 'beginner-friendly'],
  description: 'A popular winter summit trek.',
  dataSource: 'Approximate',
  waypoints: [{ name: 'Sankri', coords: [78.1, 31.1], altitudeM: 1950 }],
  itinerary: [],
};

function makeTrail(overrides: Partial<Trail> = {}): Trail {
  return { ...baseTrail, ...overrides };
}

function imgs(container: HTMLElement): HTMLImageElement[] {
  return Array.from(container.querySelectorAll('img'));
}

function illustration(container: HTMLElement): Element | null {
  // MountainIllustration renders <svg role="img"> (with or without an aria-label)
  return container.querySelector('svg[role="img"]');
}

// ---------------------------------------------------------------------------
// TrailCard — full variant photo gate
// ---------------------------------------------------------------------------

describe('TrailCard photo gate (full variant)', () => {
  const approvedTrail = makeTrail({
    imageUrl: '/trail-photos/kedarkantha.webp',
    imageThumbUrl: '/trail-photos/kedarkantha-thumb.webp',
    imageApproved: true,
  });

  it('renders the thumb image when imageApproved === true', () => {
    const { container } = render(<TrailCard trail={approvedTrail} />);
    const cardImgs = imgs(container);
    expect(cardImgs).toHaveLength(1);
    expect(cardImgs[0].getAttribute('src')).toContain('kedarkantha-thumb.webp');
    // Illustration must not render alongside the photo.
    expect(illustration(container)).toBeNull();
  });

  it('renders the mountain illustration instead of the image when imageApproved === false', () => {
    const { container } = render(
      <TrailCard
        trail={makeTrail({
          imageUrl: '/trail-photos/kedarkantha.webp',
          imageThumbUrl: '/trail-photos/kedarkantha-thumb.webp',
          imageApproved: false,
        })}
      />,
    );
    expect(imgs(container)).toHaveLength(0);
    const svg = illustration(container);
    expect(svg).not.toBeNull();
    expect(svg?.getAttribute('aria-label')).toBe('Mountain landscape for Kedarkantha Peak');
  });

  it('renders the mountain illustration when imageApproved is missing entirely', () => {
    const { container } = render(
      <TrailCard
        trail={makeTrail({
          imageUrl: '/trail-photos/kedarkantha.webp',
          imageThumbUrl: '/trail-photos/kedarkantha-thumb.webp',
          imageApproved: undefined,
        })}
      />,
    );
    expect(imgs(container)).toHaveLength(0);
    expect(illustration(container)).not.toBeNull();
  });

  it('renders the mountain illustration when approved but no image URL exists', () => {
    const { container } = render(<TrailCard trail={makeTrail({ imageApproved: true })} />);
    expect(imgs(container)).toHaveLength(0);
    expect(illustration(container)).not.toBeNull();
  });

  it('swaps to the mountain illustration when the image errors (onError)', async () => {
    const { container } = render(<TrailCard trail={approvedTrail} />);
    expect(imgs(container)).toHaveLength(1);

    fireEvent.error(imgs(container)[0]);

    await waitFor(() => {
      expect(imgs(container)).toHaveLength(0);
    });
    expect(illustration(container)).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// TrailCard — compact variant photo gate
// ---------------------------------------------------------------------------

describe('TrailCard photo gate (compact variant)', () => {
  const approvedTrail = makeTrail({
    imageUrl: '/trail-photos/kedarkantha.webp',
    imageThumbUrl: '/trail-photos/kedarkantha-thumb.webp',
    imageApproved: true,
  });

  it('renders the thumb image when imageApproved === true', () => {
    const { container } = render(<TrailCard trail={approvedTrail} variant="compact" />);
    const cardImgs = imgs(container);
    expect(cardImgs).toHaveLength(1);
    expect(cardImgs[0].getAttribute('src')).toContain('kedarkantha-thumb.webp');
    expect(illustration(container)).toBeNull();
  });

  it('renders the mountain illustration when imageApproved === false', () => {
    const { container } = render(
      <TrailCard
        trail={makeTrail({
          imageUrl: '/trail-photos/kedarkantha.webp',
          imageThumbUrl: '/trail-photos/kedarkantha-thumb.webp',
          imageApproved: false,
        })}
        variant="compact"
      />,
    );
    expect(imgs(container)).toHaveLength(0);
    expect(illustration(container)).not.toBeNull();
  });

  it('swaps to the mountain illustration when the image errors (onError)', async () => {
    const { container } = render(<TrailCard trail={approvedTrail} variant="compact" />);
    expect(imgs(container)).toHaveLength(1);

    fireEvent.error(imgs(container)[0]);

    await waitFor(() => {
      expect(imgs(container)).toHaveLength(0);
    });
    expect(illustration(container)).not.toBeNull();
  });
});

// ---------------------------------------------------------------------------
// PhotoStrip — only approved photos; ridgeline SVG otherwise
// ---------------------------------------------------------------------------

describe('PhotoStrip photo gate', () => {
  const month = new Date().getMonth() + 1;

  function stripTrail(slug: string, approved: boolean): PhotoStripTrail {
    return {
      slug,
      name: `Trail ${slug}`,
      image_url: `/trail-photos/${slug}.webp`,
      imageApproved: approved,
      best_months: [month],
      state: 'Uttarakhand',
      max_altitude: 3000,
    };
  }

  it('renders one image per approved trail and no illustration images', () => {
    const trails = [stripTrail('a', true), stripTrail('b', true), stripTrail('c', true)];
    const { container } = render(<PhotoStrip trails={trails} currentMonth={month} />);
    expect(imgs(container)).toHaveLength(3);
    // No fallback ridgeline SVG anywhere.
    expect(
      container.querySelectorAll('svg[aria-label="Mountain ridgeline illustration"]'),
    ).toHaveLength(0);
  });

  it('renders the ridgeline SVG fallback (never an img) for unapproved photos', () => {
    const trails = [stripTrail('a', false), stripTrail('b', false), stripTrail('c', false)];
    const { container } = render(<PhotoStrip trails={trails} currentMonth={month} />);
    // Unapproved trails are padded in by the < 3 fallback path, but they must
    // never render an <img>: each card shows the ridgeline illustration.
    expect(imgs(container)).toHaveLength(0);
    expect(
      container.querySelectorAll('svg[aria-label="Mountain ridgeline illustration"]').length,
    ).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// CinematicHero — only approved photos join the crossfade
// ---------------------------------------------------------------------------

describe('CinematicHero photo gate', () => {
  function heroPhoto(slug: string, approved: boolean): CinematicHeroPhoto {
    return {
      image_url: `https://example.com/${slug}.jpg`,
      image_thumb_url: `https://example.com/${slug}-thumb.jpg`,
      image_approved: approved,
      name: slug,
      slug,
      state: 'Uttarakhand',
      max_altitude: 3000,
      difficulty: 'Moderate',
    };
  }

  it('renders only approved photos, never an unapproved one', () => {
    const photos = [
      heroPhoto('approved-one', true),
      heroPhoto('approved-two', true),
      heroPhoto('approved-three', true),
      heroPhoto('unapproved-one', false),
      heroPhoto('unapproved-two', false),
    ];
    const { container } = render(<CinematicHero photos={photos} trailCount={109} />);

    const srcs = imgs(container).map((img) => img.getAttribute('src') ?? '');
    expect(srcs).toHaveLength(3);
    expect(srcs.some((src) => src.includes('approved-one'))).toBe(true);
    expect(srcs.some((src) => src.includes('approved-two'))).toBe(true);
    expect(srcs.some((src) => src.includes('approved-three'))).toBe(true);
    expect(srcs.some((src) => src.includes('unapproved-one'))).toBe(false);
    expect(srcs.some((src) => src.includes('unapproved-two'))).toBe(false);
  });

  it('drops a hero image that fails to load (onError) so no broken image remains', async () => {
    const photos = [heroPhoto('hero-one', true), heroPhoto('hero-two', true)];
    const { container } = render(<CinematicHero photos={photos} trailCount={109} />);

    const failed = imgs(container).find((img) =>
      (img.getAttribute('src') ?? '').includes('hero-one'),
    );
    expect(failed).toBeTruthy();

    fireEvent.error(failed as HTMLImageElement);

    await waitFor(() => {
      const srcs = imgs(container).map((img) => img.getAttribute('src') ?? '');
      expect(srcs.some((src) => src.includes('hero-one'))).toBe(false);
      expect(srcs.some((src) => src.includes('hero-two'))).toBe(true);
    });
  });
});
