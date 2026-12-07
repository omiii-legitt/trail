/**
 * Trail data validator.
 * Usage: npx tsx scripts/validate-trails.ts
 * Checks: required fields, enums, coordinate bounds, unique slugs, types.
 */
import { z } from 'zod';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

const INDIAN_BOUNDS = { lng: [68, 98], lat: [6, 37] };
const NEPAL_BOUNDS = { lng: [80, 89], lat: [26, 31] };

const tagVocabulary = [
  'snow', 'lake', 'pass', 'peak', 'waterfall', 'cultural', 'beginner-friendly',
  'glacier', 'forest', 'desert', 'river', 'temple',
];

const TrailSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'slug must be kebab-case lowercase'),
  name: z.string().min(2),
  country: z.enum(['India', 'Nepal']),
  region: z.string().min(2),
  startCoords: z.tuple([z.number(), z.number()]),
  distanceKm: z.number().positive().max(500),
  elevationGainM: z.number().min(0).max(9000),
  maxAltitudeM: z.number().min(0).max(9000),
  durationDays: z.number().min(1).max(40),
  difficulty: z.enum(['Easy', 'Moderate', 'Hard', 'Expert']),
  bestMonths: z.array(z.string()).min(1),
  permitInfo: z.string(),
  nearestTown: z.string(),
  howToReach: z.string(),
  safetyNotes: z.array(z.string()),
  highlights: z.array(z.string()),
  tags: z.array(z.enum(tagVocabulary as [string, ...string[]])),
  description: z.string().min(40),
  dataSource: z.string(),
  waypoints: z.array(z.object({
    name: z.string(),
    coords: z.tuple([z.number(), z.number()]),
    altitudeM: z.number(),
  })),
  itinerary: z.array(z.object({
    day: z.number().int().min(1),
    from: z.string(),
    to: z.string(),
    distanceKm: z.number().min(0),
    elevationM: z.number(),
    notes: z.string(),
  })),
  route: z.object({
    type: z.literal('LineString'),
    coordinates: z.array(z.tuple([z.number(), z.number()])).min(2),
  }),
});

function coordError(country: string, lng: number, lat: number): string | null {
  if (country === 'India') {
    if (lng < INDIAN_BOUNDS.lng[0] || lng > INDIAN_BOUNDS.lng[1]) return `India lng ${lng} outside 68-98`;
    if (lat < INDIAN_BOUNDS.lat[0] || lat > INDIAN_BOUNDS.lat[1]) return `India lat ${lat} outside 6-37`;
  } else {
    if (lng < NEPAL_BOUNDS.lng[0] || lng > NEPAL_BOUNDS.lng[1]) return `Nepal lng ${lng} outside 80-89`;
    if (lat < NEPAL_BOUNDS.lat[0] || lat > NEPAL_BOUNDS.lat[1]) return `Nepal lat ${lat} outside 26-31`;
  }
  return null;
}

// ── Main ───────────────────────────────────────────────────────────────────
const dir = join(__dirname, '..', 'data', 'trails');
const files = readdirSync(dir).filter((f: string) => f.endsWith('.json'));

const allSlugs = new Set<string>();
const existing = new Set<string>();
// Load existing TS data slugs by importing compiled TS is complex; read raw text instead
const tsRaw = readFileSync(join(__dirname, '..', 'data', 'trails.ts'), 'utf-8');
const slugMatches = [...tsRaw.matchAll(/slug:\s*'([^']+)'/g)];
slugMatches.forEach((m) => existing.add(m[1]));

const perRegion: Record<string, number> = {};
let total = 0;
const errors: string[] = [];

for (const file of files) {
  const raw = readFileSync(join(dir, file), 'utf-8');
  const trails = JSON.parse(raw) as unknown[];
  for (const t of trails) {
    const r = (t as { slug: string; region: string });
    total++;
    perRegion[r.region] = (perRegion[r.region] ?? 0) + 1;

    if (existing.has(r.slug)) errors.push(`${file}: DUPLICATE slug vs existing data: ${r.slug}`);
    if (allSlugs.has(r.slug)) errors.push(`${file}: DUPLICATE slug within JSON: ${r.slug}`);
    allSlugs.add(r.slug);

    const parsed = TrailSchema.safeParse(t);
    if (!parsed.success) {
      parsed.error.issues.forEach((iss) => errors.push(`${file}/${r.slug}: ${iss.path.join('.')} — ${iss.message}`));
      continue;
    }
    const trail = parsed.data;
    const cErr = coordError(trail.country, trail.startCoords[0], trail.startCoords[1]);
    if (cErr) errors.push(`${file}/${r.slug}: ${cErr}`);
  }
}

console.log('\n=== Validation summary ===');
console.log(`Regions:`);
Object.entries(perRegion).sort().forEach(([region, count]) => {
  console.log(`  ${region}: ${count} new trails`);
});
console.log(`New JSON trails: ${total}`);
console.log(`Existing TS trails: ${existing.size}`);
console.log(`Combined total after merge: ${existing.size + total}`);
console.log(`\n${errors.length === 0 ? '✓ No errors.' : `✗ ${errors.length} errors:`}`);
errors.forEach((e) => console.log(`  ${e}`));
process.exit(errors.length > 0 ? 1 : 0);
