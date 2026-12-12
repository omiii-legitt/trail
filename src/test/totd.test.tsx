/**
 * PHASE 3 / PHASE 6 - Trail of the Day component behaviour.
 *
 * Pick-logic tests (random among approved trails, session stability) live in
 * src/test/totd.test.ts. This file covers the component:
 * - Server render shows no card (no hydration mismatch), then it fades in.
 * - The pick persists across remounts while sessionStorage keeps it, and
 *   re-picks when the session storage is cleared.
 * - The card shows the hero fact over the description teaser.
 * - No approved photos means no card at all.
 * - CinematicHero starts the crossfade on the totdSlug photo's index.
 */
import React from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import TrailOfTheDay from '@/components/hero/TrailOfTheDay';
import CinematicHero from '@/components/hero/CinematicHero';
import type { TrailOfTheDayPhoto } from '@/components/hero/TrailOfTheDay';
import type { CinematicHeroPhoto } from '@/components/hero/CinematicHero';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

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
// TrailOfTheDay component - client-only render, fade-in, heroFact
// ---------------------------------------------------------------------------

describe('TrailOfTheDay component', () => {
  beforeEach(() => {
    clearTotdStorage();
  });
  afterEach(() => {
    clearTotdStorage();
    vi.restoreAllMocks();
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

  it('shows the same trail on a second mount while sessionStorage still holds the slug', async () => {
    // rng 0.9 over an approved pool of 3 -> index 2 -> 'Trail C'.
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const first = render(<TrailOfTheDay photos={makePhotos()} />);
    await waitFor(() => {
      expect(screen.getAllByText('Trail C').length).toBeGreaterThan(0);
    });
    expect(sessionStorage.getItem('totd-slug')).toBe('c');
    first.unmount();

    // A different rng must not change the session-stable pick.
    vi.spyOn(Math, 'random').mockRestore();
    vi.spyOn(Math, 'random').mockReturnValue(0.0);
    render(<TrailOfTheDay photos={makePhotos()} />);
    await waitFor(() => {
      expect(screen.getAllByText('Trail C').length).toBeGreaterThan(0);
    });
    expect(screen.queryByText('Trail A')).toBeNull();
    expect(sessionStorage.getItem('totd-slug')).toBe('c');
  });

  it('re-picks (a different trail) when sessionStorage is cleared between mounts', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.9);
    const first = render(<TrailOfTheDay photos={makePhotos()} />);
    await waitFor(() => {
      expect(screen.getAllByText('Trail C').length).toBeGreaterThan(0);
    });
    first.unmount();

    sessionStorage.removeItem('totd-slug');
    vi.spyOn(Math, 'random').mockRestore();
    vi.spyOn(Math, 'random').mockReturnValue(0.0);
    render(<TrailOfTheDay photos={makePhotos()} />);
    await waitFor(() => {
      expect(screen.getAllByText('Trail A').length).toBeGreaterThan(0);
    });
    expect(sessionStorage.getItem('totd-slug')).toBe('a');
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

  it('falls back to the first complete sentence of the description when heroFact is missing', async () => {
    const description = 'Kedarkantha is a great winter trek. It offers panoramic views.';
    const photos: TrailOfTheDayPhoto[] = [
      { image_url: '/trail-photos/a.webp', imageApproved: true, name: 'Trail A', slug: 'a', description },
    ];
    render(<TrailOfTheDay photos={photos} />);
    // Should show only the first sentence, not the full description
    expect(await screen.findByText('Kedarkantha is a great winter trek.')).toBeTruthy();
    expect(screen.queryByText(description)).toBeNull();
  });

  it('shows no teaser when description has no sentence boundary and is long', async () => {
    const longDescription = 'D'.repeat(150);
    const photos: TrailOfTheDayPhoto[] = [
      { image_url: '/trail-photos/a.webp', imageApproved: true, name: 'Trail A', slug: 'a', description: longDescription },
    ];
    render(<TrailOfTheDay photos={photos} />);
    // No teaser — no truncation with "…"
    await waitFor(() => {
      expect(screen.queryByText(longDescription)).toBeNull();
      expect(screen.queryByText(/…/)).toBeNull();
    });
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
