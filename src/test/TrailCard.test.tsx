import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import TrailCard from '@/components/trail/TrailCard';
import type { Trail } from '@/types/trail';

const trail: Trail = {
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
  highlights: ['360° panorama'],
  tags: ['snow', 'peak', 'beginner-friendly'],
  description: 'A popular winter summit trek.',
  dataSource: 'Approximate',
  waypoints: [{ name: 'Sankri', coords: [78.1, 31.1], altitudeM: 1950 }],
  itinerary: [],
};

// ---------------------------------------------------------------------------
// Full variant (default)
// ---------------------------------------------------------------------------

describe('TrailCard – full variant', () => {
  it('renders the trail name', () => {
    render(<TrailCard trail={trail} />);
    expect(screen.getByText('Kedarkantha Peak')).toBeInTheDocument();
  });

  it('renders region and country', () => {
    render(<TrailCard trail={trail} />);
    expect(screen.getByText(/Uttarakhand/)).toBeInTheDocument();
    expect(screen.getByText(/India/)).toBeInTheDocument();
  });

  it('renders distance', () => {
    const { container } = render(<TrailCard trail={trail} />);
    expect(container.textContent).toContain('12');
    expect(container.textContent).toContain('km');
  });

  it('renders difficulty badge', () => {
    render(<TrailCard trail={trail} />);
    // There may be multiple "Moderate" texts (badge + dot label)
    const badges = screen.getAllByText('Moderate');
    expect(badges.length).toBeGreaterThan(0);
  });

  it('link points to /trails/[slug]', () => {
    render(<TrailCard trail={trail} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/trails/kedarkantha');
  });

  it('renders top 3 tags', () => {
    render(<TrailCard trail={trail} />);
    expect(screen.getByText('snow')).toBeInTheDocument();
    expect(screen.getByText('peak')).toBeInTheDocument();
    expect(screen.getByText('beginner-friendly')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Compact variant
// ---------------------------------------------------------------------------

describe('TrailCard – compact variant', () => {
  it('renders the trail name', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    expect(screen.getByText('Kedarkantha Peak')).toBeInTheDocument();
  });

  it('renders region and country', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    expect(screen.getByText(/Uttarakhand/)).toBeInTheDocument();
  });

  it('renders distance', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    expect(screen.getByText(/12 km/)).toBeInTheDocument();
  });

  it('renders difficulty badge', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    const badges = screen.getAllByText('Moderate');
    expect(badges.length).toBeGreaterThan(0);
  });

  it('link points to /trails/[slug]', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/trails/kedarkantha');
  });

  it('calls onClick when the card is clicked', () => {
    const onClick = vi.fn();
    render(<TrailCard trail={trail} variant="compact" onClick={onClick} />);
    const card = screen.getByRole('button');
    fireEvent.click(card);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('calls onClick when Enter is pressed', () => {
    const onClick = vi.fn();
    render(<TrailCard trail={trail} variant="compact" onClick={onClick} />);
    const card = screen.getByRole('button');
    fireEvent.keyDown(card, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('marks card as selected when selected prop is true', () => {
    render(<TrailCard trail={trail} variant="compact" onClick={vi.fn()} selected={true} />);
    const card = screen.getByRole('button');
    expect(card).toHaveAttribute('aria-current', 'true');
  });
});
