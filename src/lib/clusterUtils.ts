/**
 * Cluster utility functions for map markers
 */

export interface DifficultyCounts {
  easy: number;
  moderate: number;
  hard: number;
  expert: number;
}

export interface DonutSegment {
  color: string;
  strokeDasharray: string;
  strokeDashoffset: number;
}

/**
 * Counts each difficulty tier from an array of GeoJSON point features.
 * Each feature should have `properties.difficulty` as 'Easy' | 'Moderate' | 'Hard' | 'Expert'.
 */
export function aggregateDifficulty(
  features: GeoJSON.Feature[]
): DifficultyCounts {
  const counts: DifficultyCounts = {
    easy: 0,
    moderate: 0,
    hard: 0,
    expert: 0,
  };

  for (const feature of features) {
    const difficulty = feature.properties?.difficulty;
    if (difficulty === 'Easy') counts.easy++;
    else if (difficulty === 'Moderate') counts.moderate++;
    else if (difficulty === 'Hard') counts.hard++;
    else if (difficulty === 'Expert') counts.expert++;
  }

  return counts;
}

/**
 * Converts difficulty counts to SVG circle stroke-dasharray/dashoffset values for a donut chart.
 * Returns one entry per difficulty tier with its color.
 * Zero-count tiers produce zero-length arcs.
 */
export function computeDonutSegments(
  counts: DifficultyCounts,
  radius: number,
  // strokeWidth is accepted for API symmetry but not needed in pure SVG dasharray math
  _strokeWidth?: number
): DonutSegment[] {
  const colors = {
    easy: '#22c55e',
    moderate: '#f59e0b',
    hard: '#f97316',
    expert: '#ef4444',
  };

  const total = counts.easy + counts.moderate + counts.hard + counts.expert;
  if (total === 0) return [];

  const circumference = 2 * Math.PI * radius;
  const segments: DonutSegment[] = [];
  let cumulativeFraction = 0;

  const tiers: Array<{ key: keyof DifficultyCounts; color: string }> = [
    { key: 'easy', color: colors.easy },
    { key: 'moderate', color: colors.moderate },
    { key: 'hard', color: colors.hard },
    { key: 'expert', color: colors.expert },
  ];

  for (const { key, color } of tiers) {
    const count = counts[key];
    if (count === 0) continue;

    const fraction = count / total;
    const arcLength = fraction * circumference;

    segments.push({
      color,
      strokeDasharray: `${arcLength} ${circumference}`,
      strokeDashoffset: -cumulativeFraction * circumference,
    });

    cumulativeFraction += fraction;
  }

  return segments;
}
