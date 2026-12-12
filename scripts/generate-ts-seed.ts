/**
 * Generates SQL seed files for trails defined in data/trails.ts (baseTrails)
 * that are NOT present in data/trails/*.json files.
 * Usage: npx tsx scripts/generate-ts-seed.ts
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const OUT_DIR = join(__dirname, '..', 'supabase', 'seed');
const BATCH_SIZE = 20;

const COLS = [
  'slug', 'name', 'country', 'region', 'start_coords', 'route',
  'distance_km', 'elevation_gain_m', 'max_altitude_m', 'duration_days',
  'difficulty', 'best_months', 'permit_info', 'nearest_town', 'how_to_reach',
  'safety_notes', 'highlights', 'tags', 'description', 'data_source',
  'waypoints', 'itinerary',
];

function esc(s: string): string {
  return s.replace(/'/g, "''");
}

function lit(v: unknown, forceJsonb = false): string {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (forceJsonb || typeof v === 'object') return `$json$${JSON.stringify(v)}$json$::jsonb`;
  if (Array.isArray(v)) return `ARRAY[${(v as unknown[]).map((x) => `'${esc(String(x))}'`).join(',')}]`;
  return `'${esc(String(v))}'`;
}

// Collect slugs already covered by JSON files
const jsonDir = join(__dirname, '..', 'data', 'trails');
const jsonFiles = readdirSync(jsonDir).filter((f: string) => f.endsWith('.json'));
const jsonSlugs = new Set<string>();
for (const f of jsonFiles) {
  const batch = JSON.parse(readFileSync(join(jsonDir, f), 'utf-8')) as Array<{ slug: string }>;
  for (const t of batch) jsonSlugs.add(t.slug);
}
console.log(`JSON slugs: ${jsonSlugs.size}`);

// Import the baseTrails from the TS file by dynamically requiring it
// We use a path alias workaround: resolve tsconfig paths manually
// Since data/trails.ts imports from JSON files at the bottom, we only need baseTrails.
// We'll parse the TS file text to extract baseTrails data as JSON.
// Better approach: compile + import with tsx path support.

// Actually: tsx will resolve @/ aliases if tsconfig has paths.
// Let's just import the trails array directly.
// The file exports `trails` which includes both baseTrails and JSON trails merged.
// We'll filter out JSON slugs.

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { trails } = require('../data/trails') as { trails: Array<Record<string, unknown>> };

const tsOnlyTrails = trails.filter((t) => !jsonSlugs.has(t.slug as string));
console.log(`TS-only trails (not in JSON): ${tsOnlyTrails.length}`);

mkdirSync(OUT_DIR, { recursive: true });

const batches: Array<Array<Record<string, unknown>>> = [];
for (let i = 0; i < tsOnlyTrails.length; i += BATCH_SIZE) {
  batches.push(tsOnlyTrails.slice(i, i + BATCH_SIZE));
}

batches.forEach((batch, i) => {
  const n = i + 1;
  let sql = `-- Missing TS trails batch ${n} - ${batch.length} trails. Idempotent: ON CONFLICT (slug) DO NOTHING.\nBEGIN;\n\n`;
  for (const rec of batch) {
    const vals = COLS.map((c) => {
      switch (c) {
        case 'start_coords': return lit(rec.startCoords, true);
        case 'route': return lit(rec.route, true);
        case 'distance_km': return lit(rec.distanceKm);
        case 'elevation_gain_m': return lit(rec.elevationGainM);
        case 'max_altitude_m': return lit(rec.maxAltitudeM);
        case 'duration_days': return lit(rec.durationDays);
        case 'best_months': return lit(rec.bestMonths, true);
        case 'permit_info': return lit(rec.permitInfo);
        case 'nearest_town': return lit(rec.nearestTown);
        case 'how_to_reach': return lit(rec.howToReach);
        case 'safety_notes': return lit(rec.safetyNotes, true);
        case 'highlights': return lit(rec.highlights, true);
        case 'tags': return lit(rec.tags, true);
        case 'data_source': return lit(rec.dataSource);
        case 'waypoints': return lit(rec.waypoints, true);
        case 'itinerary': return lit(rec.itinerary, true);
        default: return lit(rec[c]);
      }
    });
    sql += `INSERT INTO public.trails (${COLS.join(',')})\nVALUES (${vals.join(',\n       ')})\nON CONFLICT (slug) DO NOTHING;\n\n`;
  }
  sql += `COMMIT;\n`;
  const out = join(OUT_DIR, `missing-ts-${n}.sql`);
  writeFileSync(out, sql, 'utf-8');
  console.log(`  Wrote ${out} (${batch.length} inserts)`);
});

console.log(`\nDone: ${batches.length} missing-ts file(s).`);
