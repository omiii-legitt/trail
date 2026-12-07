/**
 * Seed SQL generator. Usage: npx tsx scripts/generate-seed.ts
 * Reads data/trails/*.json, emits supabase/seed/seed-N.sql (~20 trails each).
 * Uses $json$...$json$ dollar-quoting for jsonb — no escaping errors possible.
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
  if (Array.isArray(v)) return `ARRAY[${v.map((x) => `'${esc(String(x))}'`).join(',')}]`;
  return `'${esc(String(v))}'`;
}

// ── Main ───────────────────────────────────────────────────────────────────
mkdirSync(OUT_DIR, { recursive: true });
const dir = join(__dirname, '..', 'data', 'trails');
const files = readdirSync(dir).filter((f: string) => f.endsWith('.json'));

const trails: Record<string, unknown>[] = [];
for (const f of files) {
  const batch = JSON.parse(readFileSync(join(dir, f), 'utf-8'));
  trails.push(...batch);
}
console.log(`Loaded ${trails.length} trails from ${files.length} file(s).`);

const batches: Record<string, unknown>[][] = [];
for (let i = 0; i < trails.length; i += BATCH_SIZE) {
  batches.push(trails.slice(i, i + BATCH_SIZE));
}

batches.forEach((batch, i) => {
  const n = i + 1;
  let sql = `-- Seed batch ${n} - ${batch.length} trails. Idempotent: ON CONFLICT (slug) DO NOTHING.\nBEGIN;\n\n`;
  for (const t of batch) {
    const rec = t as Record<string, unknown>;
    const vals = COLS.map((c) => {
      switch (c) {
        case 'start_coords': return lit(rec.startCoords, true);
        case 'route': return lit(rec.route);
        case 'distance_km': return lit(rec.distanceKm);
        case 'elevation_gain_m': return lit(rec.elevationGainM);
        case 'max_altitude_m': return lit(rec.maxAltitudeM);
        case 'duration_days': return lit(rec.durationDays);
        case 'best_months': return lit(rec.bestMonths);
        case 'permit_info': return lit(rec.permitInfo);
        case 'nearest_town': return lit(rec.nearestTown);
        case 'how_to_reach': return lit(rec.howToReach);
        case 'safety_notes': return lit(rec.safetyNotes);
        case 'data_source': return lit(rec.dataSource);
        default: return lit(rec[c]);
      }
    });
    sql += `INSERT INTO trails (${COLS.join(',')})\nVALUES (${vals.join(',\n       ')})\nON CONFLICT (slug) DO NOTHING;\n\n`;
  }
  sql += `COMMIT;\n`;
  const out = join(OUT_DIR, `seed-${n}.sql`);
  writeFileSync(out, sql, 'utf-8');
  console.log(`  Wrote ${out} (${batch.length} inserts)`);
});

console.log(`\nDone: ${batches.length} seed file(s). Run schema.sql first, then seed-1.sql, seed-2.sql, ... in order.`);
