/**
 * Seed SQL generator — unified for all trail sources.
 * Usage: npx tsx scripts/generate-seed.ts
 *
 * Reads: data/trails/*.json  AND  data/trails.ts (via require)
 * Emits: supabase/seed/seed-N.sql  (~20 trails each, all 109 trails)
 *
 * Column type rules (matching public.trails schema):
 *   text[]  → ARRAY['a','b']::text[]  (apostrophes doubled; empty → '{}'::text[])
 *   jsonb   → $json$...$json$::jsonb
 *   numeric/integer → bare number or NULL
 *   text    → 'escaped string'
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const OUT_DIR = join(__dirname, '..', 'supabase', 'seed');
const BATCH_SIZE = 20;

// Columns in the exact order they will appear in the INSERT statements.
// Matches public.trails schema (image columns excluded — populated via images.sql).
const COLS = [
  'slug', 'name', 'country', 'region',
  'start_coords', 'route',
  'distance_km', 'elevation_gain_m', 'max_altitude_m', 'duration_days',
  'difficulty',
  'best_months',   // text[]
  'permit_info', 'nearest_town', 'how_to_reach',
  'safety_notes',  // text[]
  'highlights',    // text[]
  'tags',          // text[]
  'description', 'data_source',
  'waypoints', 'itinerary',  // jsonb
];

// Columns that must be emitted as text[] literals.
const TEXT_ARRAY_COLS = new Set(['best_months', 'safety_notes', 'highlights', 'tags']);

// Columns that must be emitted as jsonb dollar-quoted literals.
const JSONB_COLS = new Set(['start_coords', 'route', 'waypoints', 'itinerary']);

// ---------------------------------------------------------------------------
// Literal emitters
// ---------------------------------------------------------------------------

/** Double apostrophes for use inside single-quoted SQL strings. */
function esc(s: string): string {
  return s.replace(/'/g, "''");
}

/**
 * Emit one SQL literal for column `col` with value `v`.
 *
 * - null/undefined  → NULL
 * - number          → bare number  (numeric / integer columns)
 * - boolean         → TRUE / FALSE
 * - text[] columns  → ARRAY['a','b']::text[]  or '{}'::text[]
 * - jsonb columns   → $json$...$json$::jsonb
 * - string          → 'escaped'
 * - fallback object → $json$...$json$::jsonb  (should not happen for known cols)
 */
function colLit(col: string, v: unknown): string {
  if (v === null || v === undefined) return 'NULL';

  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';

  // text[] — must be checked before generic object/array handling
  if (TEXT_ARRAY_COLS.has(col)) {
    if (!Array.isArray(v)) {
      // Shouldn't happen, but degrade gracefully
      console.warn(`[warn] ${col} expected text[] but got ${typeof v}; emitting empty array`);
      return `'{}'::text[]`;
    }
    if ((v as unknown[]).length === 0) return `'{}'::text[]`;
    const items = (v as unknown[]).map((x) => `'${esc(String(x))}'`).join(', ');
    return `ARRAY[${items}]::text[]`;
  }

  // jsonb — dollar-quoted to avoid any escaping issues with Unicode / special chars
  if (JSONB_COLS.has(col)) {
    return `$json$${JSON.stringify(v)}$json$::jsonb`;
  }

  // Plain string
  if (typeof v === 'string') return `'${esc(v)}'`;

  // Fallback for unexpected objects (log a warning)
  console.warn(`[warn] ${col}: unexpected type ${typeof v}, falling back to jsonb`);
  return `$json$${JSON.stringify(v)}$json$::jsonb`;
}

// ---------------------------------------------------------------------------
// Field mapping: DB column name → JS/TS field name
// ---------------------------------------------------------------------------

const FIELD_MAP: Record<string, string> = {
  start_coords:    'startCoords',
  distance_km:     'distanceKm',
  elevation_gain_m:'elevationGainM',
  max_altitude_m:  'maxAltitudeM',
  duration_days:   'durationDays',
  best_months:     'bestMonths',
  permit_info:     'permitInfo',
  nearest_town:    'nearestTown',
  how_to_reach:    'howToReach',
  safety_notes:    'safetyNotes',
  data_source:     'dataSource',
};

function getField(rec: Record<string, unknown>, col: string): unknown {
  const jsKey = FIELD_MAP[col] ?? col;
  return rec[jsKey];
}

// ---------------------------------------------------------------------------
// Load trail data from both sources
// ---------------------------------------------------------------------------

// 1. JSON files
const jsonDir = join(__dirname, '..', 'data', 'trails');
const jsonFiles = readdirSync(jsonDir).filter((f: string) => f.endsWith('.json'));
const jsonTrails: Record<string, unknown>[] = [];
const jsonSlugs = new Set<string>();

for (const f of jsonFiles) {
  const batch = JSON.parse(readFileSync(join(jsonDir, f), 'utf-8')) as Record<string, unknown>[];
  for (const t of batch) {
    jsonTrails.push(t);
    jsonSlugs.add(t.slug as string);
  }
}
console.log(`Loaded ${jsonTrails.length} trails from ${jsonFiles.length} JSON file(s).`);

// 2. TS file (requires tsx to be active, which it is since we're running via npx tsx)
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { trails: allTsTrails } = require('../data/trails') as { trails: Array<Record<string, unknown>> };
const tsOnlyTrails = allTsTrails.filter((t) => !jsonSlugs.has(t.slug as string));
console.log(`Loaded ${allTsTrails.length} trails from data/trails.ts; ${tsOnlyTrails.length} are TS-only.`);

// Merge: JSON trails first, then TS-only trails (preserves existing seed numbering)
const allTrails = [...jsonTrails, ...tsOnlyTrails];
console.log(`Total: ${allTrails.length} trails → ${Math.ceil(allTrails.length / BATCH_SIZE)} seed file(s).`);

// ---------------------------------------------------------------------------
// Emit SQL
// ---------------------------------------------------------------------------

mkdirSync(OUT_DIR, { recursive: true });

// Delete old seed files so stale batches don't linger
const existing = readdirSync(OUT_DIR).filter((f) => f.match(/^seed-\d+\.sql$/));
for (const f of existing) {
  const { unlinkSync } = require('fs') as typeof import('fs');
  unlinkSync(join(OUT_DIR, f));
}

// Split into batches of BATCH_SIZE
const batches: Record<string, unknown>[][] = [];
for (let i = 0; i < allTrails.length; i += BATCH_SIZE) {
  batches.push(allTrails.slice(i, i + BATCH_SIZE));
}

batches.forEach((batch, i) => {
  const n = i + 1;
  let sql =
    `-- Seed batch ${n} / ${batches.length} — ${batch.length} trails.\n` +
    `-- Idempotent: ON CONFLICT (slug) DO NOTHING.\n` +
    `-- Run schema.sql first; run batches in order seed-1.sql … seed-${batches.length}.sql\n` +
    `BEGIN;\n\n`;

  for (const rec of batch) {
    const vals = COLS.map((col) => colLit(col, getField(rec, col)));
    sql +=
      `INSERT INTO public.trails (${COLS.join(', ')})\n` +
      `VALUES (\n  ${vals.join(',\n  ')}\n)\nON CONFLICT (slug) DO NOTHING;\n\n`;
  }

  sql += `COMMIT;\n`;
  const out = join(OUT_DIR, `seed-${n}.sql`);
  writeFileSync(out, sql, 'utf-8');
  console.log(`  Wrote seed-${n}.sql  (${batch.length} inserts)`);
});

console.log(`\nDone. Run in Supabase SQL editor in order:`);
for (let i = 1; i <= batches.length; i++) {
  console.log(`  supabase/seed/seed-${i}.sql`);
}
