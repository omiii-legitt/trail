import { describe, it, expect } from 'vitest';
import { aggregateDifficulty, computeDonutSegments } from '@/lib/clusterUtils';

// ---------------------------------------------------------------------------
// aggregateDifficulty
// ---------------------------------------------------------------------------

describe('aggregateDifficulty', () => {
  function makeFeature(difficulty: string): GeoJSON.Feature {
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [0, 0] },
      properties: { difficulty },
    };
  }

  it('returns all zeros for an empty array', () => {
    const result = aggregateDifficulty([]);
    expect(result).toEqual({ easy: 0, moderate: 0, hard: 0, expert: 0 });
  });

  it('counts a single Easy feature', () => {
    const result = aggregateDifficulty([makeFeature('Easy')]);
    expect(result).toEqual({ easy: 1, moderate: 0, hard: 0, expert: 0 });
  });

  it('counts a single Moderate feature', () => {
    const result = aggregateDifficulty([makeFeature('Moderate')]);
    expect(result).toEqual({ easy: 0, moderate: 1, hard: 0, expert: 0 });
  });

  it('counts a single Hard feature', () => {
    const result = aggregateDifficulty([makeFeature('Hard')]);
    expect(result).toEqual({ easy: 0, moderate: 0, hard: 1, expert: 0 });
  });

  it('counts a single Expert feature', () => {
    const result = aggregateDifficulty([makeFeature('Expert')]);
    expect(result).toEqual({ easy: 0, moderate: 0, hard: 0, expert: 1 });
  });

  it('correctly aggregates a mixed array', () => {
    const features = [
      makeFeature('Easy'),
      makeFeature('Easy'),
      makeFeature('Moderate'),
      makeFeature('Hard'),
      makeFeature('Expert'),
      makeFeature('Expert'),
    ];
    const result = aggregateDifficulty(features);
    expect(result).toEqual({ easy: 2, moderate: 1, hard: 1, expert: 2 });
  });

  it('does not crash on unknown difficulty values', () => {
    const features = [
      makeFeature('Unknown'),
      makeFeature(''),
      makeFeature('Easy'),
    ];
    const result = aggregateDifficulty(features);
    expect(result).toEqual({ easy: 1, moderate: 0, hard: 0, expert: 0 });
  });

  it('does not crash when properties is null', () => {
    const feature: GeoJSON.Feature = {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [0, 0] },
      properties: null,
    };
    const result = aggregateDifficulty([feature]);
    expect(result).toEqual({ easy: 0, moderate: 0, hard: 0, expert: 0 });
  });
});

// ---------------------------------------------------------------------------
// computeDonutSegments
// ---------------------------------------------------------------------------

describe('computeDonutSegments', () => {
  const palette = {
    easy: '#22c55e',
    moderate: '#f59e0b',
    hard: '#f97316',
    expert: '#ef4444',
  };

  it('returns empty array for all-zero counts', () => {
    const result = computeDonutSegments({ easy: 0, moderate: 0, hard: 0, expert: 0 }, 20, 4);
    expect(result).toHaveLength(0);
  });

  it('returns a single segment for a single-difficulty input', () => {
    const result = computeDonutSegments({ easy: 5, moderate: 0, hard: 0, expert: 0 }, 20, 4);
    expect(result).toHaveLength(1);
    expect(result[0].color).toBe(palette.easy);
    // dashoffset starts at 0 for the first segment
    expect(result[0].strokeDashoffset).toBeCloseTo(0);
  });

  it('assigns correct colors from the palette', () => {
    const counts = { easy: 1, moderate: 1, hard: 1, expert: 1 };
    const segments = computeDonutSegments(counts, 20, 4);
    expect(segments).toHaveLength(4);
    const colors = segments.map((s) => s.color);
    expect(colors).toContain(palette.easy);
    expect(colors).toContain(palette.moderate);
    expect(colors).toContain(palette.hard);
    expect(colors).toContain(palette.expert);
  });

  it('segments sum to the full circumference', () => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const counts = { easy: 3, moderate: 5, hard: 2, expert: 1 };
    const segments = computeDonutSegments(counts, radius, 4);

    // Sum of arc lengths equals circumference
    const totalArc = segments.reduce((acc, seg) => {
      const arcLen = parseFloat(seg.strokeDasharray.split(' ')[0]);
      return acc + arcLen;
    }, 0);
    expect(totalArc).toBeCloseTo(circumference, 5);
  });

  it('zero-count tiers produce no segment', () => {
    const counts = { easy: 3, moderate: 0, hard: 2, expert: 0 };
    const segments = computeDonutSegments(counts, 20, 4);
    // Only easy and hard
    expect(segments).toHaveLength(2);
    expect(segments[0].color).toBe(palette.easy);
    expect(segments[1].color).toBe(palette.hard);
  });

  it('dashoffset accumulates correctly across segments', () => {
    const radius = 20;
    const circumference = 2 * Math.PI * radius;
    const counts = { easy: 1, moderate: 1, hard: 0, expert: 0 };
    const segments = computeDonutSegments(counts, radius, 4);
    expect(segments).toHaveLength(2);

    // First segment starts at 0
    expect(segments[0].strokeDashoffset).toBeCloseTo(0);
    // Second segment offset = -(0.5 * circumference)
    expect(segments[1].strokeDashoffset).toBeCloseTo(-(0.5 * circumference), 5);
  });
});
