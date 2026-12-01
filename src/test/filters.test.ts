import { describe, it, expect } from 'vitest';
import { filterTrails, sortTrails } from '@/lib/filters';
import type { Trail } from '@/types/trail';

// ---------------------------------------------------------------------------
// Minimal trail factory
// ---------------------------------------------------------------------------

function makeTrail(overrides: Partial<Trail> & { slug: string }): Trail {
  return {
    slug: overrides.slug,
    name: overrides.name ?? overrides.slug,
    country: overrides.country ?? 'India',
    region: overrides.region ?? 'Uttarakhand',
    startCoords: overrides.startCoords ?? [78, 31],
    route: overrides.route ?? { type: 'LineString', coordinates: [[78, 31], [78.1, 31.1]] },
    distanceKm: overrides.distanceKm ?? 10,
    elevationGainM: overrides.elevationGainM ?? 500,
    maxAltitudeM: overrides.maxAltitudeM ?? 3000,
    durationDays: overrides.durationDays ?? 3,
    difficulty: overrides.difficulty ?? 'Moderate',
    bestMonths: overrides.bestMonths ?? ['May', 'June'],
    permitInfo: overrides.permitInfo ?? '',
    nearestTown: overrides.nearestTown ?? 'Town',
    howToReach: overrides.howToReach ?? '',
    safetyNotes: overrides.safetyNotes ?? [],
    highlights: overrides.highlights ?? [],
    tags: overrides.tags ?? [],
    description: overrides.description ?? 'A trail.',
    dataSource: overrides.dataSource ?? 'Approximate',
    waypoints: overrides.waypoints ?? [],
    itinerary: overrides.itinerary ?? [],
  };
}

const easyIndia = makeTrail({ slug: 'easy-india', difficulty: 'Easy', country: 'India', region: 'Himachal Pradesh', distanceKm: 5, elevationGainM: 300, durationDays: 1, bestMonths: ['April', 'May'], tags: ['beginner-friendly', 'lake'] });
const moderateNepal = makeTrail({ slug: 'moderate-nepal', difficulty: 'Moderate', country: 'Nepal', region: 'Annapurna', distanceKm: 15, elevationGainM: 1200, durationDays: 5, bestMonths: ['October', 'November'], tags: ['pass', 'snow'] });
const hardIndia = makeTrail({ slug: 'hard-india', difficulty: 'Hard', country: 'India', region: 'Uttarakhand', distanceKm: 30, elevationGainM: 2500, durationDays: 10, bestMonths: ['June', 'July'], tags: ['peak', 'glacier'] });
const expertNepal = makeTrail({ slug: 'expert-nepal', difficulty: 'Expert', country: 'Nepal', region: 'Everest', distanceKm: 55, elevationGainM: 4500, durationDays: 20, bestMonths: ['March', 'April', 'October'], tags: ['peak', 'snow', 'pass'] });

const ALL_TRAILS = [easyIndia, moderateNepal, hardIndia, expertNepal];

// ---------------------------------------------------------------------------
// filterTrails
// ---------------------------------------------------------------------------

describe('filterTrails', () => {
  it('returns all trails when no filters are set', () => {
    const result = filterTrails(ALL_TRAILS, {});
    expect(result).toHaveLength(4);
  });

  it('filters by difficulty – single value', () => {
    const result = filterTrails(ALL_TRAILS, { difficulty: ['Easy'] });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('easy-india');
  });

  it('filters by difficulty – multiple values', () => {
    const result = filterTrails(ALL_TRAILS, { difficulty: ['Moderate', 'Hard'] });
    expect(result).toHaveLength(2);
    const slugs = result.map((t) => t.slug);
    expect(slugs).toContain('moderate-nepal');
    expect(slugs).toContain('hard-india');
  });

  it('filters by country India', () => {
    const result = filterTrails(ALL_TRAILS, { country: 'India' });
    expect(result).toHaveLength(2);
    result.forEach((t) => expect(t.country).toBe('India'));
  });

  it('filters by country Nepal', () => {
    const result = filterTrails(ALL_TRAILS, { country: 'Nepal' });
    expect(result).toHaveLength(2);
    result.forEach((t) => expect(t.country).toBe('Nepal'));
  });

  it('filters by region', () => {
    const result = filterTrails(ALL_TRAILS, { region: 'Everest' });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('expert-nepal');
  });

  it('filters by maxDistanceKm', () => {
    const result = filterTrails(ALL_TRAILS, { maxDistanceKm: 20 });
    expect(result).toHaveLength(2);
    result.forEach((t) => expect(t.distanceKm).toBeLessThanOrEqual(20));
  });

  it('filters by maxElevationGainM', () => {
    const result = filterTrails(ALL_TRAILS, { maxElevationGainM: 1500 });
    expect(result).toHaveLength(2);
    result.forEach((t) => expect(t.elevationGainM).toBeLessThanOrEqual(1500));
  });

  it('filters by durationDays range', () => {
    // easy-india=1d, moderate-nepal=5d, hard-india=10d, expert-nepal=20d
    // range [4,12] → moderate-nepal (5) and hard-india (10)
    const result = filterTrails(ALL_TRAILS, { durationDays: [4, 12] });
    expect(result).toHaveLength(2);
    const slugs = result.map((t) => t.slug);
    expect(slugs).toContain('moderate-nepal');
    expect(slugs).toContain('hard-india');
  });

  it('filters out trails below duration minimum', () => {
    const result = filterTrails(ALL_TRAILS, { durationDays: [2, 30] });
    // easy-india has 1 day → excluded
    expect(result.some((t) => t.slug === 'easy-india')).toBe(false);
  });

  it('filters out trails above duration maximum', () => {
    const result = filterTrails(ALL_TRAILS, { durationDays: [1, 15] });
    // expert-nepal has 20 days → excluded
    expect(result.some((t) => t.slug === 'expert-nepal')).toBe(false);
  });

  it('filters by bestMonth', () => {
    const result = filterTrails(ALL_TRAILS, { bestMonth: 'October' });
    // moderate-nepal and expert-nepal have October
    expect(result).toHaveLength(2);
    result.forEach((t) => expect(t.bestMonths).toContain('October'));
  });

  it('filters by tags – requires ALL listed tags', () => {
    // expert-nepal has 'peak', 'snow', 'pass'; hard-india has 'peak', 'glacier' (no snow)
    // So only expert-nepal has both 'peak' and 'snow'
    const result = filterTrails(ALL_TRAILS, { tags: ['peak', 'snow'] });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('expert-nepal');
    expect(result[0].tags).toContain('peak');
    expect(result[0].tags).toContain('snow');
  });

  it('filters by single tag', () => {
    const result = filterTrails(ALL_TRAILS, { tags: ['lake'] });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('easy-india');
  });

  // Edge cases

  it('returns empty array for empty input', () => {
    const result = filterTrails([], { difficulty: ['Easy'] });
    expect(result).toHaveLength(0);
  });

  it('returns empty array when no trails match', () => {
    const result = filterTrails(ALL_TRAILS, { difficulty: ['Easy'], country: 'Nepal' });
    expect(result).toHaveLength(0);
  });

  it('applies all filters simultaneously', () => {
    const result = filterTrails(ALL_TRAILS, {
      difficulty: ['Expert'],
      country: 'Nepal',
      region: 'Everest',
      maxDistanceKm: 100,
      maxElevationGainM: 5000,
      durationDays: [15, 25],
      bestMonth: 'October',
      tags: ['peak'],
    });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('expert-nepal');
  });

  it('ignores difficulty filter when empty array', () => {
    const result = filterTrails(ALL_TRAILS, { difficulty: [] });
    expect(result).toHaveLength(4);
  });

  it('ignores country filter when empty string', () => {
    const result = filterTrails(ALL_TRAILS, { country: '' });
    expect(result).toHaveLength(4);
  });
});

// ---------------------------------------------------------------------------
// sortTrails
// ---------------------------------------------------------------------------

describe('sortTrails', () => {
  it('sorts by name alphabetically', () => {
    const result = sortTrails(ALL_TRAILS, 'name');
    const names = result.map((t) => t.name);
    expect(names).toEqual([...names].sort());
  });

  it('sorts by distance ascending', () => {
    const result = sortTrails(ALL_TRAILS, 'distance');
    for (let i = 1; i < result.length; i++) {
      expect(result[i].distanceKm).toBeGreaterThanOrEqual(result[i - 1].distanceKm);
    }
  });

  it('sorts by difficulty Easy → Moderate → Hard → Expert', () => {
    const order = ['Easy', 'Moderate', 'Hard', 'Expert'];
    const result = sortTrails(ALL_TRAILS, 'difficulty');
    result.forEach((t, i) => {
      const prevOrder = i > 0 ? order.indexOf(result[i - 1].difficulty) : -1;
      expect(order.indexOf(t.difficulty)).toBeGreaterThanOrEqual(prevOrder);
    });
  });

  it('sorts by elevation gain ascending', () => {
    const result = sortTrails(ALL_TRAILS, 'elevation');
    for (let i = 1; i < result.length; i++) {
      expect(result[i].elevationGainM).toBeGreaterThanOrEqual(result[i - 1].elevationGainM);
    }
  });

  it('does not mutate the original array', () => {
    const original = [...ALL_TRAILS];
    sortTrails(ALL_TRAILS, 'name');
    expect(ALL_TRAILS.map((t) => t.slug)).toEqual(original.map((t) => t.slug));
  });

  it('handles an empty array gracefully', () => {
    expect(sortTrails([], 'name')).toEqual([]);
  });
});
