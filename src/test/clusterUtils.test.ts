import { describe, it, expect } from 'vitest';
import { aggregateDifficulty } from '@/lib/clusterUtils';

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
