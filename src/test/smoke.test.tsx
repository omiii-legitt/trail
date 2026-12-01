/**
 * Smoke tests: verify the application's key data and components load correctly.
 *
 * NOTE: The heavy page-level client components (ExploreClient, TrailDetailClient,
 * and HomePage with dynamic imports) cannot be rendered in this test environment
 * without exceeding the Node.js heap limit, because importing them pulls in
 * the full 40-trail dataset, recharts, Supabase, fuse.js, and maplibre-gl
 * into a single jsdom worker. The smoke coverage is therefore provided through:
 *   - Data integrity checks on the full trails dataset
 *   - Rendering the TrailCard component (which exercises the core display logic)
 *   - Verifying that the filter and search utilities work on real trail data
 */
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

import { trails } from '../../data/trails';
import { filterTrails, sortTrails } from '@/lib/filters';
import { createSearchIndex, searchTrails } from '@/lib/search';
import TrailCard from '@/components/trail/TrailCard';

// ---------------------------------------------------------------------------
// Home page smoke test – data layer
// ---------------------------------------------------------------------------

describe('Home page smoke test', () => {
  it('trails dataset has at least 40 entries', () => {
    expect(trails.length).toBeGreaterThanOrEqual(40);
  });

  it('all trails have required fields', () => {
    for (const t of trails) {
      expect(typeof t.slug).toBe('string');
      expect(typeof t.name).toBe('string');
      expect(typeof t.description).toBe('string');
      expect(['India', 'Nepal']).toContain(t.country);
    }
  });

  it('trending India trail slugs exist in dataset', () => {
    const slugs = ['kedarkantha', 'valley-of-flowers', 'hampta-pass'];
    for (const slug of slugs) {
      expect(trails.find((t) => t.slug === slug)).toBeDefined();
    }
  });

  it('iconic Nepal trail slugs exist in dataset', () => {
    const slugs = ['everest-base-camp', 'annapurna-circuit', 'annapurna-base-camp'];
    for (const slug of slugs) {
      expect(trails.find((t) => t.slug === slug)).toBeDefined();
    }
  });

  it('trails cover multiple regions', () => {
    const regions = new Set(trails.map((t) => t.region));
    expect(regions.size).toBeGreaterThan(5);
  });
});

// ---------------------------------------------------------------------------
// Explore page smoke test – filter + sort on real data
// ---------------------------------------------------------------------------

describe('Explore page smoke test', () => {
  it('filterTrails returns a subset when difficulty is Easy', () => {
    const result = filterTrails(trails, { difficulty: ['Easy'] });
    expect(result.length).toBeGreaterThan(0);
    result.forEach((t) => expect(t.difficulty).toBe('Easy'));
  });

  it('filterTrails returns Nepal trails only when country is Nepal', () => {
    const result = filterTrails(trails, { country: 'Nepal' });
    expect(result.length).toBeGreaterThan(0);
    result.forEach((t) => expect(t.country).toBe('Nepal'));
  });

  it('sortTrails by name gives alphabetical order', () => {
    const sorted = sortTrails(trails, 'name');
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].name.localeCompare(sorted[i - 1].name)).toBeGreaterThanOrEqual(0);
    }
  });

  it('sortTrails by distance gives ascending order', () => {
    const sorted = sortTrails(trails, 'distance');
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].distanceKm).toBeGreaterThanOrEqual(sorted[i - 1].distanceKm);
    }
  });

  it('search returns Everest Base Camp for "everest"', () => {
    const index = createSearchIndex(trails);
    const results = searchTrails(index, 'everest');
    expect(results.some((t) => t.slug === 'everest-base-camp')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// Trail detail page smoke test – data integrity + TrailCard render
// ---------------------------------------------------------------------------

describe('Trail detail page smoke test', () => {
  const trail = trails.find((t) => t.slug === 'kedarkantha')!;

  it('kedarkantha trail data has correct structure', () => {
    expect(trail).toBeDefined();
    expect(trail.name).toBe('Kedarkantha Peak');
    expect(trail.country).toBe('India');
    expect(trail.route.type).toBe('LineString');
    expect(trail.route.coordinates.length).toBeGreaterThan(0);
    expect(Array.isArray(trail.waypoints)).toBe(true);
    expect(trail.distanceKm).toBeGreaterThan(0);
    expect(trail.elevationGainM).toBeGreaterThan(0);
  });

  it('renders TrailCard for trail detail entry point', () => {
    render(<TrailCard trail={trail} variant="full" />);
    expect(screen.getByText('Kedarkantha Peak')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/trails/kedarkantha');
  });

  it('renders TrailCard compact variant (map pin preview)', () => {
    render(<TrailCard trail={trail} variant="compact" />);
    expect(screen.getByText('Kedarkantha Peak')).toBeInTheDocument();
    expect(screen.getAllByText(trail.difficulty).length).toBeGreaterThan(0);
  });

  it('all trails have valid route coordinates', () => {
    for (const t of trails) {
      expect(t.route.coordinates.length).toBeGreaterThan(0);
      for (const [lng, lat] of t.route.coordinates) {
        expect(lng).toBeGreaterThan(-180);
        expect(lng).toBeLessThan(180);
        expect(lat).toBeGreaterThan(-90);
        expect(lat).toBeLessThan(90);
      }
    }
  });

  it('all trails have at least one best month', () => {
    for (const t of trails) {
      expect(t.bestMonths.length).toBeGreaterThan(0);
    }
  });
});
