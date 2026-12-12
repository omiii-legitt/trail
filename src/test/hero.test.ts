import { describe, it, expect } from 'vitest';
import { buildExploreParams, getMatchingTrails } from '@/components/hero/SentenceBuilder';
import { filterTrails } from '@/lib/filters';
import { trails as allTrails } from '../../data/trails';
import type { Difficulty } from '@/types/trail';

// ---------------------------------------------------------------------------
// buildExploreParams
// ---------------------------------------------------------------------------

describe('buildExploreParams', () => {
  it('returns empty string when all filters are Any', () => {
    const result = buildExploreParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      duration: 'Any',
    });
    expect(result).toBe('');
  });

  it('encodes difficulty param', () => {
    const result = buildExploreParams({
      difficulty: 'Easy',
      month: 'Any',
      region: 'Any',
      duration: 'Any',
    });
    expect(result).toContain('difficulty=Easy');
  });

  it('encodes month param', () => {
    const result = buildExploreParams({
      difficulty: 'Any',
      month: 'December',
      region: 'Any',
      duration: 'Any',
    });
    expect(result).toContain('month=December');
  });

  it('encodes region param', () => {
    const result = buildExploreParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Maharashtra',
      duration: 'Any',
    });
    expect(result).toContain('region=Maharashtra');
  });

  it('encodes duration param', () => {
    const result = buildExploreParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      duration: '2-3',
    });
    expect(result).toContain('duration=2-3');
  });

  it('encodes all params together', () => {
    const result = buildExploreParams({
      difficulty: 'Moderate',
      month: 'October',
      region: 'Uttarakhand',
      duration: '4-6',
    });
    expect(result).toContain('difficulty=Moderate');
    expect(result).toContain('month=October');
    expect(result).toContain('region=Uttarakhand');
    expect(result).toContain('duration=4-6');
  });

  it('does not include "Any" values in params', () => {
    const result = buildExploreParams({
      difficulty: 'Hard',
      month: 'Any',
      region: 'Any',
      duration: '7+',
    });
    expect(result).not.toContain('month');
    expect(result).not.toContain('region');
    expect(result).toContain('difficulty=Hard');
    expect(result).toContain('duration=7%2B');
  });

  it('produces the right URL for the "1 day" duration', () => {
    const result = buildExploreParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      duration: '1',
    });
    expect(result).toContain('duration=1');
  });
});

// ---------------------------------------------------------------------------
// getMatchingTrails — result count equals filterTrails for the same inputs
// ---------------------------------------------------------------------------

describe('getMatchingTrails count matches filterTrails', () => {
  const cases: Array<{
    label: string;
    difficulty: 'Any' | Difficulty;
    month: string;
    region: string;
    duration: 'Any' | '1' | '2-3' | '4-6' | '7+';
  }> = [
    { label: 'no filters', difficulty: 'Any', month: 'Any', region: 'Any', duration: 'Any' },
    { label: 'Easy only', difficulty: 'Easy', month: 'Any', region: 'Any', duration: 'Any' },
    { label: 'October month', difficulty: 'Any', month: 'October', region: 'Any', duration: 'Any' },
    { label: 'Uttarakhand region', difficulty: 'Any', month: 'Any', region: 'Uttarakhand', duration: 'Any' },
    { label: '1-day duration', difficulty: 'Any', month: 'Any', region: 'Any', duration: '1' },
    { label: '2-3 day duration', difficulty: 'Any', month: 'Any', region: 'Any', duration: '2-3' },
    { label: '7+ days duration', difficulty: 'Any', month: 'Any', region: 'Any', duration: '7+' },
    { label: 'combined Easy + October', difficulty: 'Easy', month: 'October', region: 'Any', duration: 'Any' },
  ];

  for (const { label, difficulty, month, region, duration } of cases) {
    it(`${label}`, () => {
      const durationRanges: Record<string, [number, number] | null> = {
        Any: null,
        '1': [1, 1],
        '2-3': [2, 3],
        '4-6': [4, 6],
        '7+': [7, 999],
      };

      // Build equivalent filterTrails call
      const filters = {
        difficulty: difficulty !== 'Any' ? [difficulty as Difficulty] : undefined,
        bestMonth: month !== 'Any' ? month : undefined,
        region: region !== 'Any' ? region : undefined,
        durationDays: (durationRanges[duration] ?? undefined) as [number, number] | undefined,
      };

      const fromFilter = filterTrails(allTrails, filters).length;
      const fromSentence = getMatchingTrails({ difficulty, month, region, duration }).length;

      expect(fromSentence).toBe(fromFilter);
    });
  }
});
