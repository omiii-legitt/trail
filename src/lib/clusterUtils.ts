/**
 * Cluster utility functions for map markers.
 * computeDonutSegments has been removed — clusters now use native MapLibre layers.
 */

export interface DifficultyCounts {
  easy: number;
  moderate: number;
  hard: number;
  expert: number;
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
