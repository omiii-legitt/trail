import type { Trail } from '@/types/trail';

/**
 * Generates a GPX 1.1 XML string from a Trail's route and waypoints.
 * Pure function — no DOM access.
 */
export function generateGPX(trail: Trail): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const trkpts = trail.route.coordinates
    .map(([lng, lat]) => `    <trkpt lat="${lat}" lon="${lng}"></trkpt>`)
    .join('\n');

  const wpts = trail.waypoints
    .map(
      (wp) =>
        `<wpt lat="${wp.coords[1]}" lon="${wp.coords[0]}">\n  <ele>${wp.altitudeM}</ele>\n  <name>${esc(wp.name)}</name>\n</wpt>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Trail Explorer"
  xmlns="http://www.topografix.com/GPX/1/1"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd">
  <metadata>
    <name>${esc(trail.name)}</name>
    <desc>${esc(trail.description.slice(0, 200))}</desc>
  </metadata>
  <trk>
    <name>${esc(trail.name)}</name>
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
${wpts}
</gpx>`;
}
