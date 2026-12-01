import { describe, it, expect } from 'vitest';
import { generateGPX } from '@/lib/gpx';
import type { Trail } from '@/types/trail';

function makeTrail(overrides: Partial<Trail> & { slug: string }): Trail {
  return {
    slug: overrides.slug,
    name: overrides.name ?? 'Test Trail',
    country: 'India',
    region: 'Uttarakhand',
    startCoords: [78.1, 31.1],
    route: overrides.route ?? {
      type: 'LineString',
      coordinates: [
        [78.1, 31.1],
        [78.2, 31.2],
        [78.3, 31.3],
      ],
    },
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
    description: overrides.description ?? 'A trail description.',
    dataSource: 'Approximate',
    waypoints: overrides.waypoints ?? [
      { name: 'Base Village', coords: [78.1, 31.1], altitudeM: 2000 },
      { name: 'Summit Camp', coords: [78.3, 31.3], altitudeM: 3000 },
    ],
    itinerary: [],
  };
}

describe('generateGPX', () => {
  it('outputs a valid XML declaration', () => {
    const gpx = generateGPX(makeTrail({ slug: 'test' }));
    expect(gpx).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  });

  it('outputs a <gpx> root element', () => {
    const gpx = generateGPX(makeTrail({ slug: 'test' }));
    expect(gpx).toContain('<gpx version="1.1"');
    expect(gpx).toContain('</gpx>');
  });

  it('contains the trail name in metadata', () => {
    const gpx = generateGPX(makeTrail({ slug: 'named', name: 'Kedarkantha Peak' }));
    expect(gpx).toContain('Kedarkantha Peak');
  });

  it('contains a <trkpt> for each route coordinate', () => {
    const trail = makeTrail({
      slug: 'coord-test',
      route: {
        type: 'LineString',
        coordinates: [
          [78.1, 31.1],
          [78.2, 31.2],
          [78.3, 31.3],
          [78.4, 31.4],
        ],
      },
      waypoints: [],
    });
    const gpx = generateGPX(trail);
    const trkptMatches = gpx.match(/<trkpt /g);
    expect(trkptMatches).not.toBeNull();
    expect(trkptMatches!.length).toBe(4);
  });

  it('writes trkpt with correct lat/lon attributes', () => {
    const trail = makeTrail({
      slug: 'latlon-test',
      route: {
        type: 'LineString',
        coordinates: [[78.5, 31.7]],
      },
      waypoints: [],
    });
    const gpx = generateGPX(trail);
    // route coordinates are [lng, lat]; GPX uses lat/lon
    expect(gpx).toContain('lat="31.7"');
    expect(gpx).toContain('lon="78.5"');
  });

  it('contains a <wpt> element for each waypoint', () => {
    const trail = makeTrail({
      slug: 'wpt-test',
      waypoints: [
        { name: 'Start', coords: [78.1, 31.1], altitudeM: 2000 },
        { name: 'Camp 1', coords: [78.2, 31.2], altitudeM: 2500 },
        { name: 'Summit', coords: [78.3, 31.3], altitudeM: 3000 },
      ],
    });
    const gpx = generateGPX(trail);
    const wptMatches = gpx.match(/<wpt /g);
    expect(wptMatches).not.toBeNull();
    expect(wptMatches!.length).toBe(3);
  });

  it('writes waypoint names correctly', () => {
    const trail = makeTrail({
      slug: 'wptname-test',
      waypoints: [{ name: 'Juda Ka Talab', coords: [78.13, 31.15], altitudeM: 2708 }],
    });
    const gpx = generateGPX(trail);
    expect(gpx).toContain('<name>Juda Ka Talab</name>');
  });

  it('writes waypoint elevation', () => {
    const trail = makeTrail({
      slug: 'wptele-test',
      waypoints: [{ name: 'Camp', coords: [78.1, 31.1], altitudeM: 3200 }],
    });
    const gpx = generateGPX(trail);
    expect(gpx).toContain('<ele>3200</ele>');
  });

  it('escapes HTML special characters in trail name', () => {
    const trail = makeTrail({ slug: 'escape-test', name: 'Trail & <Test>' });
    const gpx = generateGPX(trail);
    expect(gpx).toContain('Trail &amp; &lt;Test&gt;');
    expect(gpx).not.toContain('Trail & <Test>');
  });

  it('produces no <wpt> elements when waypoints array is empty', () => {
    const trail = makeTrail({ slug: 'no-wpt', waypoints: [] });
    const gpx = generateGPX(trail);
    expect(gpx).not.toContain('<wpt ');
  });

  it('still produces a valid <trk> section with no waypoints', () => {
    const trail = makeTrail({ slug: 'no-wpt-2', waypoints: [] });
    const gpx = generateGPX(trail);
    expect(gpx).toContain('<trk>');
    expect(gpx).toContain('</trk>');
    expect(gpx).toContain('<trkseg>');
  });
});
