import Fuse from 'fuse.js';
import type { Trail } from '@/types/trail';

export type SearchIndex = Fuse<Trail>;

export function createSearchIndex(trails: Trail[]): SearchIndex {
  return new Fuse(trails, {
    keys: [
      { name: 'name', weight: 0.4 },
      { name: 'region', weight: 0.2 },
      { name: 'tags', weight: 0.2 },
      { name: 'description', weight: 0.2 },
    ],
    threshold: 0.35,
    includeScore: true,
    minMatchCharLength: 2,
  });
}

export function searchTrails(index: SearchIndex, query: string): Trail[] {
  if (!query.trim()) return [];
  return index.search(query).map((result) => result.item);
}
