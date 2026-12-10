import { describe, it, expect } from 'vitest';
import {
  haversineKm, estimateRoadKm, flightFare,
  computeLegsToBase, computeTrip,
} from '@/lib/tripCost';
import type { TrailLogistics } from '@/data/tripLogistics';

// ---------------------------------------------------------------------------
// Utility
// ---------------------------------------------------------------------------
describe('haversineKm', () => {
  it('Delhi → Mumbai is roughly 1150–1200 km straight line', () => {
    const d = haversineKm(28.6, 77.2, 19.1, 72.9);
    expect(d).toBeGreaterThan(1100);
    expect(d).toBeLessThan(1250);
  });
  it('same point is 0', () => {
    expect(haversineKm(28.6, 77.2, 28.6, 77.2)).toBe(0);
  });
});

describe('estimateRoadKm', () => {
  it('is 1.3× haversine', () => {
    const h = haversineKm(28.6, 77.2, 19.1, 72.9);
    expect(estimateRoadKm(28.6, 77.2, 19.1, 72.9)).toBeCloseTo(h * 1.3, 1);
  });
});

describe('flightFare', () => {
  it('500km uses first band', () => {
    const f = flightFare(400);
    expect(f.min).toBe(1800);
    expect(f.max).toBe(5000);
  });
  it('very long distance uses last band', () => {
    const f = flightFare(5000);
    expect(f.min).toBe(6000);
  });
});

// ---------------------------------------------------------------------------
// computeLegsToBase
// ---------------------------------------------------------------------------
describe('computeLegsToBase', () => {
  it('always includes a bus option', () => {
    const legs = computeLegsToBase(undefined, undefined, 0, 300, 400, false, false);
    expect(legs.some((l) => l.mode.startsWith('bus'))).toBe(true);
  });

  it('includes train when railhead exists', () => {
    const legs = computeLegsToBase(50, undefined, 0, 300, 400, true, false, 'Dehradun');
    expect(legs.some((l) => l.mode === 'train')).toBe(true);
  });

  it('no train when railhead does not exist', () => {
    const legs = computeLegsToBase(undefined, undefined, 0, 300, 0, false, false);
    expect(legs.some((l) => l.mode === 'train')).toBe(false);
  });

  it('includes flight when airport exists', () => {
    const legs = computeLegsToBase(50, 100, 50, 300, 300, true, true);
    expect(legs.some((l) => l.mode === 'flight')).toBe(true);
  });

  it('assigns cheapest badge to lowest min cost leg', () => {
    const legs = computeLegsToBase(50, 100, 50, 300, 300, true, true);
    const cheapest = [...legs].sort((a, b) => a.minPerPerson - b.minPerPerson)[0];
    expect(cheapest.badge).toBe('cheapest');
  });

  it('min cost is positive', () => {
    const legs = computeLegsToBase(50, 100, 50, 300, 300, true, true);
    expect(legs.every((l) => l.minPerPerson > 0)).toBe(true);
  });

  it('max is >= min for every leg', () => {
    const legs = computeLegsToBase(50, 100, 50, 300, 300, true, true);
    expect(legs.every((l) => l.maxPerPerson >= l.minPerPerson)).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// computeTrip
// ---------------------------------------------------------------------------
describe('computeTrip', () => {
  const logistics: TrailLogistics = {
    baseTown: 'Sankri',
    nearestRailhead: { city: 'Dehradun', roadKm: 190 },
    nearestAirport: { city: 'Dehradun (DED)', roadKm: 200 },
    permitFeeInr: 150,
  };

  const baseInput = {
    logistics,
    durationDays: 6,
    travellers: 2,
    comfort: 'Standard' as const,
    originToRailheadKm: 300,
    originToAirportKm: 310,
  };

  it('returns a positive total range', () => {
    const r = computeTrip(baseInput);
    expect(r.totalPerPersonMin).toBeGreaterThan(0);
    expect(r.totalPerPersonMax).toBeGreaterThanOrEqual(r.totalPerPersonMin);
  });

  it('group total = per-person × travellers', () => {
    const r = computeTrip(baseInput);
    expect(r.totalGroupMin).toBe(r.totalPerPersonMin * 2);
    expect(r.totalGroupMax).toBe(r.totalPerPersonMax * 2);
  });

  it('permit fee is included in breakdown', () => {
    const r = computeTrip(baseInput);
    expect(r.permitFeePerPerson).toBe(150);
  });

  it('handles missing railhead gracefully', () => {
    const noRail: TrailLogistics = { baseTown: 'Lukla' };
    const r = computeTrip({ ...baseInput, logistics: noRail, originToRailheadKm: 0 });
    expect(r.totalPerPersonMin).toBeGreaterThanOrEqual(0);
  });

  it('handles undefined logistics (complete unknown)', () => {
    const r = computeTrip({ ...baseInput, logistics: undefined, originToRailheadKm: 300, originToAirportKm: 0 });
    expect(r.totalPerPersonMin).toBeGreaterThanOrEqual(0);
  });

  it('comfort Comfort costs more than Budget', () => {
    const budget  = computeTrip({ ...baseInput, comfort: 'Budget' });
    const comfort = computeTrip({ ...baseInput, comfort: 'Comfort' });
    expect(comfort.trekCostPerPerson).toBeGreaterThan(budget.trekCostPerPerson);
  });

  it('contingency is ~10% of subtotal', () => {
    const r = computeTrip(baseInput);
    const subtotal = r.totalPerPersonMin - r.contingencyPerPerson;
    const ratio = r.contingencyPerPerson / subtotal;
    expect(ratio).toBeCloseTo(0.10, 1);
  });
});

// ---------------------------------------------------------------------------
// URL param → filter tests (from Part 2)
// ---------------------------------------------------------------------------
import { filterTrails } from '@/lib/filters';
import { trails } from '../../data/trails';

describe('month filter', () => {
  it('count matches what the explore page would show', () => {
    const month = 'December';
    const expected = trails.filter((t) => t.bestMonths.includes(month)).length;
    const result = filterTrails(trails, { bestMonth: month }).length;
    expect(result).toBe(expected);
  });

  it('January filter returns a non-zero count', () => {
    const result = filterTrails(trails, { bestMonth: 'January' });
    expect(result.length).toBeGreaterThan(0);
  });

  it('unknown month returns zero', () => {
    const result = filterTrails(trails, { bestMonth: 'Movember' });
    expect(result.length).toBe(0);
  });
});

describe('region filter', () => {
  it('Maharashtra filter returns only Maharashtra trails', () => {
    const result = filterTrails(trails, { region: 'Maharashtra' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((t) => t.region === 'Maharashtra')).toBe(true);
  });

  it('Nepal country filter returns only Nepal trails', () => {
    const result = filterTrails(trails, { country: 'Nepal' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((t) => t.country === 'Nepal')).toBe(true);
  });
});
