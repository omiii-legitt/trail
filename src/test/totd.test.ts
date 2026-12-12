/**
 * PHASE 3 / PHASE 6 - Trail of the Day pick logic.
 *
 * Component-level behaviour (client-only render, fade-in, heroFact teaser,
 * CinematicHero crossfade start index) lives in src/test/totd.test.tsx.
 */
import { describe, it, expect } from 'vitest';

import { resolveTotdSlug } from '@/components/hero/TrailOfTheDay';
import type { TrailOfTheDayPhoto } from '@/components/hero/TrailOfTheDay';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

class MemorySessionStorage {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.has(key) ? (this.map.get(key) as string) : null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
}

function makePhotos(): TrailOfTheDayPhoto[] {
  return [
    { image_url: '/trail-photos/a.webp', imageApproved: true, name: 'Trail A', slug: 'a', description: 'Aaa' },
    { image_url: '/trail-photos/b.webp', imageApproved: true, name: 'Trail B', slug: 'b', description: 'Bbb' },
    { image_url: '/trail-photos/c.webp', imageApproved: true, name: 'Trail C', slug: 'c', description: 'Ccc' },
    // Never eligible: no approved photo
    { image_url: '/trail-photos/u1.webp', imageApproved: false, name: 'Unapproved U1', slug: 'u1', description: 'U1' },
    { image_url: '/trail-photos/u2.webp', name: 'Unapproved U2', slug: 'u2', description: 'U2' },
  ];
}

const APPROVED_SLUGS = ['a', 'b', 'c'];

// ---------------------------------------------------------------------------
// Randomness restricted to approved trails
// ---------------------------------------------------------------------------

describe('resolveTotdSlug - random pick among approved trails', () => {
  it('picks an approved trail for every rng value', () => {
    const storage = new MemorySessionStorage();
    for (const r of [0, 0.15, 0.34, 0.5, 0.67, 0.83, 0.999999]) {
      const slug = resolveTotdSlug(makePhotos(), storage, () => r);
      expect(APPROVED_SLUGS).toContain(slug);
    }
  });

  it('never picks a trail without imageApproved === true', () => {
    for (let i = 0; i < 200; i++) {
      const slug = resolveTotdSlug(makePhotos(), new MemorySessionStorage(), Math.random);
      expect(slug).not.toBe('u1');
      expect(slug).not.toBe('u2');
    }
  });

  it('reaches every approved trail across rng values (randomness spans the pool)', () => {
    const seen = new Set<string>();
    for (const r of [0, 0.34, 0.67, 0.99]) {
      // Fresh session storage each time: a cleared session re-picks.
      const slug = resolveTotdSlug(makePhotos(), new MemorySessionStorage(), () => r);
      seen.add(slug as string);
    }
    expect(Array.from(seen).sort()).toEqual(APPROVED_SLUGS);
  });

  it('returns null when no trail has an approved photo', () => {
    const storage = new MemorySessionStorage();
    const photos: TrailOfTheDayPhoto[] = [
      { image_url: '/trail-photos/u1.webp', imageApproved: false, name: 'U1', slug: 'u1' },
      { image_url: '/trail-photos/u2.webp', name: 'U2', slug: 'u2' },
    ];
    expect(resolveTotdSlug(photos, storage, Math.random)).toBeNull();
    expect(storage.getItem('totd-slug')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Session stability
// ---------------------------------------------------------------------------

describe('resolveTotdSlug - session stability', () => {
  it('stores the pick and returns the same slug on the second call in the same session', () => {
    const storage = new MemorySessionStorage();
    const first = resolveTotdSlug(makePhotos(), storage, () => 0.9);
    // A different rng must NOT change the outcome: the stored slug wins.
    const second = resolveTotdSlug(makePhotos(), storage, () => 0.1);
    expect(second).toBe(first);
    expect(APPROVED_SLUGS).toContain(second);
    expect(storage.getItem('totd-slug')).toBe(first);
  });

  it('changes the pick when the session storage is cleared (new session)', () => {
    const storage = new MemorySessionStorage();
    const first = resolveTotdSlug(makePhotos(), storage, () => 0.9);
    storage.removeItem('totd-slug');
    const second = resolveTotdSlug(makePhotos(), storage, () => 0.0);
    expect(second).not.toBe(first);
    expect(APPROVED_SLUGS).toContain(second);
    expect(storage.getItem('totd-slug')).toBe(second);
  });

  it('falls back to a fresh approved pick when the stored slug is no longer in the approved pool', () => {
    const storage = new MemorySessionStorage();
    storage.setItem('totd-slug', 'u1');
    const slug = resolveTotdSlug(makePhotos(), storage, () => 0.5);
    expect(APPROVED_SLUGS).toContain(slug);
    expect(storage.getItem('totd-slug')).toBe(slug);
  });

  it('works when sessionStorage is unavailable (throws)', () => {
    const throwingStorage = {
      getItem: () => {
        throw new Error('unavailable');
      },
      setItem: () => {
        throw new Error('unavailable');
      },
    };
    const slug = resolveTotdSlug(makePhotos(), throwingStorage, () => 0.34);
    expect(APPROVED_SLUGS).toContain(slug);
  });
});
