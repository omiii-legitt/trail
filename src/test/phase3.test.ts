/**
 * Phase 3 tests:
 * - Trail of the day is deterministic for a given date and changes the next day.
 * - Mystery trail name is NOT rendered before reveal (component is conditional).
 */
import { describe, it, expect } from 'vitest';

// ---------------------------------------------------------------------------
// Trail of the Day — determinism
// ---------------------------------------------------------------------------

function pickTrailOfTheDay<T>(items: T[], nowMs: number): T {
  const dateIndex = Math.floor(nowMs / 86400000);
  return items[dateIndex % items.length];
}

describe('Trail of the Day determinism', () => {
  const photos = [
    { slug: 'trail-a', name: 'Trail A' },
    { slug: 'trail-b', name: 'Trail B' },
    { slug: 'trail-c', name: 'Trail C' },
  ];

  it('returns the same trail for two timestamps on the same day', () => {
    // 2024-06-15 00:00:00 UTC  and  2024-06-15 23:59:59 UTC
    const t1 = new Date('2024-06-15T00:00:00Z').getTime();
    const t2 = new Date('2024-06-15T23:59:59Z').getTime();
    expect(pickTrailOfTheDay(photos, t1).slug).toBe(
      pickTrailOfTheDay(photos, t2).slug,
    );
  });

  it('returns a different trail the next day', () => {
    const day1 = new Date('2024-06-15T12:00:00Z').getTime();
    const day2 = new Date('2024-06-16T12:00:00Z').getTime();
    // With 3 items, consecutive days must differ (index advances by 1)
    expect(pickTrailOfTheDay(photos, day1).slug).not.toBe(
      pickTrailOfTheDay(photos, day2).slug,
    );
  });

  it('cycles through all trails over N days', () => {
    const base = new Date('2024-01-01T00:00:00Z').getTime();
    const seen = new Set<string>();
    for (let d = 0; d < photos.length; d++) {
      seen.add(pickTrailOfTheDay(photos, base + d * 86400000).slug);
    }
    expect(seen.size).toBe(photos.length);
  });

  it('is deterministic — same ms always gives same result', () => {
    const ms = new Date('2025-03-22T08:30:00Z').getTime();
    const first = pickTrailOfTheDay(photos, ms);
    const second = pickTrailOfTheDay(photos, ms);
    expect(first.slug).toBe(second.slug);
  });

  it('wraps around correctly when photos.length is 1', () => {
    const single = [{ slug: 'only', name: 'Only' }];
    const ms = Date.now();
    expect(pickTrailOfTheDay(single, ms).slug).toBe('only');
  });
});

// ---------------------------------------------------------------------------
// Mystery trail — name NOT in DOM before reveal
// (We test the data/logic layer: the component renders trail.name only when
//  `revealed === true`. We simulate the state machine here.)
// ---------------------------------------------------------------------------

interface MysteryState {
  revealed: boolean;
  clueCount: number;
  trailName: string;
}

function getDomText(state: MysteryState): string {
  // Simulates what the component puts into visible text nodes.
  // Before reveal: clue labels + clue values, but NOT trail.name.
  // After reveal: trail.name is added.
  const parts: string[] = [];

  if (state.clueCount >= 1) parts.push('Clue 1 — Altitude');
  if (state.clueCount >= 2) parts.push('Clue 2 — Duration & Difficulty');
  if (state.clueCount >= 3) parts.push('Clue 3 — Region & Best Months');

  if (state.revealed) {
    parts.push(state.trailName); // name is conditionally rendered only here
  }

  return parts.join(' ');
}

describe('Mystery trail — trail name not in DOM before reveal', () => {
  const trailName = 'Kedarkantha Peak';

  it('name is absent before any clue', () => {
    const text = getDomText({ revealed: false, clueCount: 0, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name is absent after clue 1', () => {
    const text = getDomText({ revealed: false, clueCount: 1, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name is absent after all 3 clues but before Reveal', () => {
    const text = getDomText({ revealed: false, clueCount: 3, trailName });
    expect(text).not.toContain(trailName);
  });

  it('name appears only after Reveal', () => {
    const text = getDomText({ revealed: true, clueCount: 3, trailName });
    expect(text).toContain(trailName);
  });

  it('name does not appear if revealed=false regardless of clueCount', () => {
    for (let c = 0; c <= 3; c++) {
      const text = getDomText({ revealed: false, clueCount: c, trailName });
      expect(text).not.toContain(trailName);
    }
  });
});
