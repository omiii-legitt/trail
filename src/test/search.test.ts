import { describe, it, expect } from 'vitest';
import { createSearchIndex, searchTrails } from '@/lib/search';
import type { Trail } from '@/types/trail';

function makeTrail(overrides: Partial<Trail> & { slug: string; name: string }): Trail {
  return {
    slug: overrides.slug,
    name: overrides.name,
    country: overrides.country ?? 'India',
    region: overrides.region ?? 'Uttarakhand',
    startCoords: [78, 31],
    route: { type: 'LineString', coordinates: [[78, 31], [78.1, 31.1]] },
    distanceKm: overrides.distanceKm ?? 10,
    elevationGainM: 500,
    maxAltitudeM: 3000,
    durationDays: 3,
    difficulty: 'Moderate',
    bestMonths: ['May'],
    permitInfo: '',
    nearestTown: 'Town',
    howToReach: '',
    safetyNotes: [],
    highlights: [],
    tags: overrides.tags ?? [],
    description: overrides.description ?? 'A beautiful trail.',
    dataSource: 'Approximate',
    waypoints: [],
    itinerary: [],
  };
}

const trails: Trail[] = [
  makeTrail({ slug: 'kedarkantha', name: 'Kedarkantha Peak', region: 'Uttarakhand', tags: ['snow', 'peak'], description: 'A popular winter snow trek to 3800m summit.' }),
  makeTrail({ slug: 'valley-of-flowers', name: 'Valley of Flowers', region: 'Uttarakhand', tags: ['lake', 'waterfall'], description: 'UNESCO World Heritage alpine meadow.' }),
  makeTrail({ slug: 'annapurna-base-camp', name: 'Annapurna Base Camp', region: 'Annapurna', country: 'Nepal', tags: ['peak', 'glacier'], description: 'Classic Nepal trek to 4130m base camp.' }),
  makeTrail({ slug: 'triund', name: 'Triund Hill', region: 'Himachal Pradesh', tags: ['beginner-friendly'], description: 'An easy one-day trek above McLeod Ganj.' }),
];

describe('createSearchIndex + searchTrails', () => {
  const index = createSearchIndex(trails);

  it('finds exact name match', () => {
    const results = searchTrails(index, 'Kedarkantha');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].slug).toBe('kedarkantha');
  });

  it('finds match by region', () => {
    const results = searchTrails(index, 'Annapurna');
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((t) => t.slug === 'annapurna-base-camp')).toBe(true);
  });

  it('finds fuzzy match with minor typo', () => {
    // 'Kedarkanta' is close enough to 'Kedarkantha'
    const results = searchTrails(index, 'Kedarkanta');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].slug).toBe('kedarkantha');
  });

  it('finds match by tag', () => {
    const results = searchTrails(index, 'glacier');
    expect(results.some((t) => t.slug === 'annapurna-base-camp')).toBe(true);
  });

  it('finds match by description keyword', () => {
    const results = searchTrails(index, 'UNESCO');
    expect(results.some((t) => t.slug === 'valley-of-flowers')).toBe(true);
  });

  it('returns empty array for no match', () => {
    const results = searchTrails(index, 'zzzzzyyyyyy');
    expect(results).toHaveLength(0);
  });

  it('returns empty array for empty query', () => {
    const results = searchTrails(index, '');
    expect(results).toHaveLength(0);
  });

  it('returns empty array for whitespace-only query', () => {
    const results = searchTrails(index, '   ');
    expect(results).toHaveLength(0);
  });

  it('returns Trail objects (not Fuse result wrappers)', () => {
    const results = searchTrails(index, 'Valley');
    expect(results.length).toBeGreaterThan(0);
    // Each item should be a Trail with a slug property
    results.forEach((item) => {
      expect(typeof item.slug).toBe('string');
      expect(typeof item.name).toBe('string');
    });
  });

  it('handles an empty trails array', () => {
    const emptyIndex = createSearchIndex([]);
    const results = searchTrails(emptyIndex, 'Kedarkantha');
    expect(results).toHaveLength(0);
  });
});
