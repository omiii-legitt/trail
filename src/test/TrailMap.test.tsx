import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import type { Trail } from '@/types/trail';

// ---------------------------------------------------------------------------
// Provide a toast context so TrailMap does not crash
// ---------------------------------------------------------------------------

vi.mock('@/components/ui/Toast', () => ({
  useToast: () => ({ showToast: vi.fn() }),
}));

// maplibre-gl is mocked globally in setup.ts

import TrailMap, { MapSkeleton } from '@/components/map/TrailMap';

function makeTrail(slug: string): Trail {
  return {
    slug,
    name: `Trail ${slug}`,
    country: 'India',
    region: 'Uttarakhand',
    startCoords: [78.1, 31.1],
    route: { type: 'LineString', coordinates: [[78.1, 31.1], [78.2, 31.2]] },
    distanceKm: 10,
    elevationGainM: 500,
    maxAltitudeM: 3000,
    durationDays: 3,
    difficulty: 'Moderate',
    bestMonths: ['May'],
    permitInfo: '',
    nearestTown: 'Town',
    howToReach: '',
    safetyNotes: [],
    highlights: [],
    tags: [],
    description: 'A trail.',
    dataSource: 'Approximate',
    waypoints: [],
    itinerary: [],
  };
}

const trails = [makeTrail('t1'), makeTrail('t2')];

// ---------------------------------------------------------------------------
// MapSkeleton
// ---------------------------------------------------------------------------

describe('MapSkeleton', () => {
  it('renders a loading status element', () => {
    render(<MapSkeleton />);
    expect(screen.getByRole('status', { name: /loading map/i })).toBeInTheDocument();
  });

  it('applies the given height', () => {
    const { container } = render(<MapSkeleton height="300px" />);
    const el = container.firstChild as HTMLElement;
    expect(el.style.height).toBe('300px');
  });
});

// ---------------------------------------------------------------------------
// TrailMap
// ---------------------------------------------------------------------------

describe('TrailMap', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders without crashing', () => {
    const { container } = render(<TrailMap trails={trails} />);
    // The map container div should be present
    expect(container.querySelector('[aria-label="Trail map"]')).toBeInTheDocument();
  });

  it('shows the timeout error card after 16 seconds without a load event', async () => {
    render(<TrailMap trails={trails} />);

    // Advance time by 12 seconds to trigger the timeout
    await act(async () => {
      vi.advanceTimersByTime(17000);
    });

    expect(screen.getByText(/map failed to load/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument();
  });

  it('retry button clears the error state and re-mounts the map', async () => {
    render(<TrailMap trails={trails} />);

    // Trigger the timeout to show the error card
    await act(async () => {
      vi.advanceTimersByTime(17000);
    });

    expect(screen.getByText(/map failed to load/i)).toBeInTheDocument();

    const retryButton = screen.getByRole('button', { name: /retry/i });

    // Click retry synchronously; this sets loadFailed=false and bumps mountKey
    act(() => {
      fireEvent.click(retryButton);
    });

    // Error card gone; map container is back
    expect(screen.queryByText(/map failed to load/i)).not.toBeInTheDocument();
    expect(screen.getByRole('region', { name: /trail map/i })).toBeInTheDocument();

    // Clean up: advance past the new 12-second timeout so no timer leaks
    act(() => {
      vi.advanceTimersByTime(17001);
    });
  });

  it('does not show the error card before 12 seconds', () => {
    render(<TrailMap trails={trails} />);

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.queryByText(/map failed to load/i)).not.toBeInTheDocument();
  });
});
