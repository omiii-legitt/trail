/**
 * Phase 3 - Trail of the Day: random per visitor, stable for the session.
 *
 * Covers:
 * - The pick is random among approved trails only (imageApproved === true).
 * - The pick is stable within a session (sessionStorage 'totd-slug' is reused).
 * - The pick changes when the session storage is cleared (new session).
 * - The stored slug is only honored while it exists in the approved pool.
 * - The card renders nothing before mount (no hydration mismatch), then
 *   fades in, shows heroFact over the description teaser, and notifies the
 *   parent of the picked slug.
 * - CinematicHero starts the crossfade on the totdSlug photo's index.
 */
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import TrailOfTheDay, { resolveTotdSlug } from '@/components/hero/TrailOfTheDay';
import CinematicHero from '@/components/hero/CinematicHero';
import type { TrailOfTheDayPhoto } from '@/components/hero/TrailOfTheDay';
import type { CinematicHeroPhoto } from '@/components/hero/CinematicHero';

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

function clearTotdStorage() {
  try {
    sessionStorage.removeItem('totd-slug');
    sessionStorage.removeItem('totd-dismissed');
  } catch {
    // ignore
  }
}

// ---------------------------------------------------------------------------
// resolveTotdSlug - random among approved, session-stable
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

// ---------------------------------------------------------------------------
// TrailOfTheDay component - client-only render, fade-in, heroFact
// ---------------------------------------------------------------------------

describe('TrailOfTheDay component', () => {
  beforeEach(() => {
    clearTotdStorage();
  });
  afterEach(() => {
    clearTotdStorage();
  });

  it('renders nothing on the server / before mount (no hydration mismatch)', () => {
    // renderToString never runs effects, so the client-only pick cannot happen:
    // the pre-mount render must be empty.
    const html = renderToString(<TrailOfTheDay photos={makePhotos()} />);
    expect(html).toBe('');
    expect(html).not.toContain('Trail of the day');
  });

  it('renders the card only after mount and fades it in (opacity 0 -> 1, 300ms)', async () => {
    const { container } = render(<TrailOfTheDay photos={makePhotos()} />);
    const card = (await waitFor(() => {
      const el = container.querySelector('.trail-of-the-day-card') as HTMLElement | null;
      expect(el).not.toBeNull();
      return el;
    })) as HTMLElement;
    await waitFor(
      () => {
        expect(card.style.opacity).toBe('1');
      },
      { timeout: 1000 },
    );
    expect(card.style.transition).toContain('300ms');
  });

  it('reports the picked slug to the parent via onTotdPick', async () => {
    const onTotdPick = vi.fn();
    render(<TrailOfTheDay photos={makePhotos()} onTotdPick={onTotdPick} />);
    await waitFor(() => {
      expect(onTotdPick).toHaveBeenCalled();
    });
    const reported = onTotdPick.mock.calls[0][0] as string | null;
    expect(APPROVED_SLUGS).toContain(reported);
    expect(sessionStorage.getItem('totd-slug')).toBe(reported);
  });

  it('prefers the trail heroFact over the description teaser', async () => {
    const photos = makePhotos().map((p) =>
      p.slug === 'a'
        ? { ...p, heroFact: 'Highest peak of its range and a famous sunrise trek.' }
        : { imageApproved: false } as unknown as TrailOfTheDayPhoto,
    );
    render(<TrailOfTheDay photos={photos} />);
    expect(
      await screen.findByText('Highest peak of its range and a famous sunrise trek.'),
    ).toBeTruthy();
    expect(screen.queryByText('Aaa')).toBeNull();
  });

  it('falls back to the first 100 characters of the description when heroFact is missing', async () => {
    const longDescription = 'D'.repeat(150);
    const photos: TrailOfTheDayPhoto[] = [
      { image_url: '/trail-photos/a.webp', imageApproved: true, name: 'Trail A', slug: 'a', description: longDescription },
    ];
    render(<TrailOfTheDay photos={photos} />);
    expect(await screen.findByText(`${'D'.repeat(100)}…`)).toBeTruthy();
    expect(screen.queryByText(longDescription)).toBeNull();
  });

  it('renders no card at all when no approved photos exist', async () => {
    const photos: TrailOfTheDayPhoto[] = [
      { image_url: '/trail-photos/u1.webp', imageApproved: false, name: 'U1', slug: 'u1' },
    ];
    const { container } = render(<TrailOfTheDay photos={photos} />);
    // Let the mount effect run.
    await waitFor(() => {
      expect(container.querySelector('.trail-of-the-day-card')).toBeNull();
      expect(container.querySelector('.trail-of-the-day-chip')).toBeNull();
    });
    expect(screen.queryByText('Trail of the day')).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// CinematicHero - totdSlug prop drives the first crossfade photo
// ---------------------------------------------------------------------------

function makeHeroPhoto(slug: string): CinematicHeroPhoto {
  return {
    image_url: `https://upload.wikimedia.org/wikipedia/commons/thumb/test-${slug}.jpg/1600px.jpg`,
    image_thumb_url: `https://upload.wikimedia.org/wikipedia/commons/thumb/test-${slug}.jpg/640px.jpg`,
    image_approved: true,
    name: slug,
    slug,
    state: 'Uttarakhand',
    max_altitude: 3000,
    difficulty: 'Moderate',
    hero_fact: `${slug} hero fact`,
  };
}

describe('CinematicHero totdSlug prop', () => {
  beforeEach(() => {
    clearTotdStorage();
  });
  afterEach(() => {
    clearTotdStorage();
  });

  it('starts the crossfade on the totdSlug photo instead of index 0', async () => {
    const photos = [makeHeroPhoto('kedarkantha'), makeHeroPhoto('hampta-pass'), makeHeroPhoto('roopkund')];
    const { container } = render(
      <CinematicHero photos={photos} trailCount={109} totdSlug="roopkund" />,
    );
    await waitFor(() => {
      const imgs = Array.from(container.querySelectorAll('img'));
      const active = imgs.find((img) => (img.getAttribute('src') ?? '').includes('test-roopkund'));
      expect(active).toBeTruthy();
      expect((active?.parentElement as HTMLElement).style.opacity).toBe('1');
      const inactive = imgs.find((img) => (img.getAttribute('src') ?? '').includes('test-kedarkantha'));
      expect(inactive).toBeTruthy();
      expect((inactive?.parentElement as HTMLElement).style.opacity).toBe('0');
    });
  });
});
