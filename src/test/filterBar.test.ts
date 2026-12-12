import { describe, it, expect } from 'vitest';
import { buildFilterParams, countMatchingTrails } from '@/components/hero/FilterBar';
import { filterTrails } from '@/lib/filters';
import { trails as allTrails } from '../../data/trails';
import type { Difficulty } from '@/types/trail';

// ---------------------------------------------------------------------------
// buildFilterParams — URL params match what the Explore page reads
// ---------------------------------------------------------------------------

describe('buildFilterParams', () => {
  it('returns empty string when all filters are Any/defaults', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      length: 'Any',
    });
    expect(result).toBe('');
  });

  it('sets difficulty param', () => {
    const result = buildFilterParams({
      difficulty: 'Easy',
      month: 'Any',
      region: 'Any',
      length: 'Any',
    });
    expect(result).toContain('difficulty=Easy');
  });

  it('sets month param', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'October',
      region: 'Any',
      length: 'Any',
    });
    expect(result).toContain('month=October');
  });

  it('sets region param', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Uttarakhand',
      length: 'Any',
    });
    expect(result).toContain('region=Uttarakhand');
  });

  it('sets durMin and durMax for 1-day length', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      length: '1',
    });
    expect(result).toContain('durMin=1');
    expect(result).toContain('durMax=1');
  });

  it('sets durMin and durMax for 2-3 day length', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      length: '2-3',
    });
    expect(result).toContain('durMin=2');
    expect(result).toContain('durMax=3');
  });

  it('sets durMin and durMax for 4-6 day length', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      length: '4-6',
    });
    expect(result).toContain('durMin=4');
    expect(result).toContain('durMax=6');
  });

  it('sets durMin=7 and durMax=30 for 7+ day length', () => {
    const result = buildFilterParams({
      difficulty: 'Any',
      month: 'Any',
      region: 'Any',
      length: '7+',
    });
    expect(result).toContain('durMin=7');
    expect(result).toContain('durMax=30');
  });

  it('does not include duration params when length is Any', () => {
    const result = buildFilterParams({
      difficulty: 'Hard',
      month: 'Any',
      region: 'Any',
      length: 'Any',
    });
    expect(result).not.toContain('durMin');
    expect(result).not.toContain('durMax');
  });

  it('encodes all params together', () => {
    const result = buildFilterParams({
      difficulty: 'Moderate',
      month: 'October',
      region: 'Uttarakhand',
      length: '4-6',
    });
    expect(result).toContain('difficulty=Moderate');
    expect(result).toContain('month=October');
    expect(result).toContain('region=Uttarakhand');
    expect(result).toContain('durMin=4');
    expect(result).toContain('durMax=6');
  });
});

// ---------------------------------------------------------------------------
// countMatchingTrails — equals filterTrails result count for same inputs
// ---------------------------------------------------------------------------

const LENGTH_RANGES: Record<string, [number, number] | undefined> = {
  Any: undefined,
  '1': [1, 1],
  '2-3': [2, 3],
  '4-6': [4, 6],
  '7+': [7, 30],
};

describe('countMatchingTrails matches filterTrails', () => {
  const cases: Array<{
    label: string;
    difficulty: 'Any' | Difficulty;
    month: string;
    region: string;
    length: 'Any' | '1' | '2-3' | '4-6' | '7+';
  }> = [
    { label: 'no filters', difficulty: 'Any', month: 'Any', region: 'Any', length: 'Any' },
    { label: 'Easy only', difficulty: 'Easy', month: 'Any', region: 'Any', length: 'Any' },
    { label: 'October month', difficulty: 'Any', month: 'October', region: 'Any', length: 'Any' },
    { label: 'Uttarakhand region', difficulty: 'Any', month: 'Any', region: 'Uttarakhand', length: 'Any' },
    { label: '1-day length', difficulty: 'Any', month: 'Any', region: 'Any', length: '1' },
    { label: '2-3 day length', difficulty: 'Any', month: 'Any', region: 'Any', length: '2-3' },
    { label: '7+ day length', difficulty: 'Any', month: 'Any', region: 'Any', length: '7+' },
    { label: 'combined Easy + October', difficulty: 'Easy', month: 'October', region: 'Any', length: 'Any' },
  ];

  for (const { label, difficulty, month, region, length } of cases) {
    it(label, () => {
      const fromFilter = filterTrails(allTrails, {
        difficulty: difficulty !== 'Any' ? [difficulty as Difficulty] : undefined,
        bestMonth: month !== 'Any' ? month : undefined,
        region: region !== 'Any' ? region : undefined,
        durationDays: LENGTH_RANGES[length],
      }).length;

      const fromBar = countMatchingTrails({ difficulty, month, region, length });

      expect(fromBar).toBe(fromFilter);
    });
  }
});
