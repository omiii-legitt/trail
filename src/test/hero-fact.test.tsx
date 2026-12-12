/**
 * PHASE 4 / PHASE 6 - Hero fact ("Why it's famous") rendering.
 *
 * - On the trail page hero the fact renders with the Sparkles icon and the
 *   fact text (component HeroFact, used by /trails/[slug]).
 * - When heroFact is null/undefined nothing renders at all — no empty gap,
 *   no "Why it's famous" label.
 * - TrailCard renders the fact only when present (clamped to 2 lines).
 */
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

import HeroFact from '@/components/trail/HeroFact';
import TrailCard from '@/components/trail/TrailCard';
import type { Trail } from '@/types/trail';

const FACT = 'Kedarkantha is a popular winter summit trek in Uttarakhand.';

const baseTrail: Trail = {
  slug: 'kedarkantha',
  name: 'Kedarkantha Peak',
  country: 'India',
  region: 'Uttarakhand',
  startCoords: [78.1, 31.1],
  route: { type: 'LineString', coordinates: [[78.1, 31.1], [78.2, 31.2]] },
  distanceKm: 12,
  elevationGainM: 1800,
  maxAltitudeM: 3800,
  durationDays: 6,
  difficulty: 'Moderate',
  bestMonths: ['December', 'January'],
  permitInfo: 'Forest permit required',
  nearestTown: 'Sankri',
  howToReach: 'Drive from Dehradun',
  safetyNotes: ['Carry warm layers'],
  highlights: ['360 panorama'],
  tags: ['snow', 'peak', 'beginner-friendly'],
  description: 'A popular winter summit trek.',
  dataSource: 'Approximate',
  waypoints: [{ name: 'Sankri', coords: [78.1, 31.1], altitudeM: 1950 }],
  itinerary: [],
};

function countParagraphs(container: HTMLElement): number {
  return container.querySelectorAll('p').length;
}

// ---------------------------------------------------------------------------
// Trail page hero fact line
// ---------------------------------------------------------------------------

describe('HeroFact component (trail page hero)', () => {
  it('renders the Sparkles icon and the fact text when heroFact is set', () => {
    const { container } = render(<HeroFact fact={FACT} />);
    expect(screen.getByText(`Why it's famous: ${FACT}`)).toBeTruthy();
    // lucide renders the icon as an <svg> with the icon name in its class list.
    const sparkles = container.querySelector('svg[class*="sparkles"]');
    expect(sparkles).not.toBeNull();
  });

  it('renders nothing when heroFact is null (no empty gap)', () => {
    const { container } = render(<HeroFact fact={null} />);
    expect(container.innerHTML).toBe('');
    expect(screen.queryByText(/Why it's famous/)).toBeNull();
  });

  it('renders nothing when heroFact is undefined', () => {
    const { container } = render(<HeroFact fact={undefined} />);
    expect(container.innerHTML).toBe('');
    expect(screen.queryByText(/Why it's famous/)).toBeNull();
  });

  it('renders nothing for an empty string fact', () => {
    const { container } = render(<HeroFact fact="" />);
    expect(container.innerHTML).toBe('');
  });
});

// ---------------------------------------------------------------------------
// TrailCard — fact shown only when present, no extra node otherwise
// ---------------------------------------------------------------------------

describe('TrailCard hero fact', () => {
  it('renders the heroFact text when present', () => {
    render(<TrailCard trail={{ ...baseTrail, heroFact: FACT }} />);
    expect(screen.getByText(FACT)).toBeInTheDocument();
  });

  it('clamps the fact paragraph to 2 lines on full cards', () => {
    const { container } = render(<TrailCard trail={{ ...baseTrail, heroFact: FACT }} />);
    const factP = Array.from(container.querySelectorAll('p')).find(
      (p) => p.textContent === FACT,
    ) as HTMLElement | undefined;
    expect(factP).toBeTruthy();
    expect(factP?.className).toContain('line-clamp-2');
  });

  it('renders no fact paragraph and no empty gap when heroFact is undefined', () => {
    const without = render(<TrailCard trail={baseTrail} />);
    expect(screen.queryByText(FACT)).toBeNull();
    expect(without.container.textContent).not.toContain("Why it's famous");
    const baseline = countParagraphs(without.container);
    without.unmount();

    const withFact = render(<TrailCard trail={{ ...baseTrail, heroFact: FACT }} />);
    // Exactly one extra node (the fact paragraph) — nothing rendered when absent.
    expect(countParagraphs(withFact.container)).toBe(baseline + 1);
    withFact.unmount();
  });

  it('renders no fact paragraph when heroFact is null', () => {
    const { container } = render(<TrailCard trail={{ ...baseTrail, heroFact: null }} />);
    expect(screen.queryByText(FACT)).toBeNull();
    expect(container.textContent).not.toContain("Why it's famous");
  });

  it('does not render the fact on compact cards even when present', () => {
    render(<TrailCard trail={{ ...baseTrail, heroFact: FACT }} variant="compact" />);
    expect(screen.queryByText(FACT)).toBeNull();
  });
});
