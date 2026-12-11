import type { Trail, Difficulty } from '@/types/trail';

export type SortKey = 'name' | 'distance' | 'difficulty' | 'elevation';

export interface TrailFilters {
  difficulty?: Difficulty[];
  country?: 'India' | 'Nepal' | '';
  region?: string;
  maxDistanceKm?: number;
  maxElevationGainM?: number;
  durationDays?: [number, number];
  bestMonth?: string;
  tags?: string[];
}

const DIFFICULTY_ORDER: Record<Difficulty, number> = {
  Easy: 0,
  Moderate: 1,
  Hard: 2,
  Expert: 3,
};

export function getUniqueValues<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

export function getRegions(trails: Trail[]): string[] {
  return getUniqueValues(trails.map((t) => t.region)).sort();
}

export function filterTrails(trails: Trail[], filters: TrailFilters): Trail[] {
  return trails.filter((trail) => {
    if (filters.difficulty && filters.difficulty.length > 0) {
      if (!filters.difficulty.includes(trail.difficulty)) return false;
    }

    if (filters.country) {
      if (trail.country !== filters.country) return false;
    }

    if (filters.region && filters.region !== '') {
      // Special grouped regions from the home page cards
      const NE_STATES = ['Nagaland','Mizoram','Tripura','Manipur','Meghalaya','Arunachal Pradesh','Assam','Sikkim'];
      const MP_GROUP  = ['Madhya Pradesh','Chhattisgarh','Jharkhand'];
      if (filters.region === 'northeast') {
        if (!NE_STATES.includes(trail.region)) return false;
      } else if (filters.region === 'Madhya Pradesh') {
        if (!MP_GROUP.includes(trail.region)) return false;
      } else {
        if (trail.region !== filters.region) return false;
      }
    }

    if (filters.maxDistanceKm !== undefined) {
      if (trail.distanceKm > filters.maxDistanceKm) return false;
    }

    if (filters.maxElevationGainM !== undefined) {
      if (trail.elevationGainM > filters.maxElevationGainM) return false;
    }

    if (filters.durationDays) {
      const [min, max] = filters.durationDays;
      if (trail.durationDays < min || trail.durationDays > max) return false;
    }

    if (filters.bestMonth && filters.bestMonth !== '') {
      if (!trail.bestMonths.includes(filters.bestMonth)) return false;
    }

    if (filters.tags && filters.tags.length > 0) {
      const hasAll = filters.tags.every((tag) =>
        trail.tags.includes(tag as Trail['tags'][number])
      );
      if (!hasAll) return false;
    }

    return true;
  });
}

export function sortTrails(trails: Trail[], sort: SortKey): Trail[] {
  const copy = [...trails];
  switch (sort) {
    case 'name':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'distance':
      return copy.sort((a, b) => a.distanceKm - b.distanceKm);
    case 'difficulty':
      return copy.sort(
        (a, b) => DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty]
      );
    case 'elevation':
      return copy.sort((a, b) => a.elevationGainM - b.elevationGainM);
    default:
      return copy;
  }
}
