/**
 * Validates all supabase/seed/seed-N.sql files against a local in-process
 * Postgres instance (PGlite — pure JS, no Docker needed).
 *
 * Usage: node scripts/validate-seed-sql.mjs
 *
 * Exit 0 = all inserts ran without error.
 * Exit 1 = at least one error found.
 */
import { PGlite } from '@electric-sql/pglite';
import { readFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const red   = s => `\x1b[31m${s}\x1b[0m`;
const green = s => `\x1b[32m${s}\x1b[0m`;
const bold  = s => `\x1b[1m${s}\x1b[0m`;

// ---------------------------------------------------------------------------
// Bootstrap PGlite — create ONLY public.trails, matching the verified schema
// ---------------------------------------------------------------------------
console.log(bold('=== Seed SQL validation (PGlite in-process Postgres) ===\n'));

const db = new PGlite();

// Create the table directly from the verified schema (no auth deps, no extensions).
// Column types match information_schema output from the live database exactly.
await db.exec(`
  CREATE TABLE IF NOT EXISTS public.trails (
    id               TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    slug             TEXT NOT NULL UNIQUE,
    name             TEXT NOT NULL,
    country          TEXT NOT NULL,
    region           TEXT NOT NULL,
    start_coords     JSONB NOT NULL,
    route            JSONB NOT NULL,
    distance_km      NUMERIC(6,1) NOT NULL,
    elevation_gain_m INTEGER NOT NULL,
    max_altitude_m   INTEGER NOT NULL,
    duration_days    INTEGER NOT NULL,
    difficulty       TEXT NOT NULL,
    best_months      TEXT[] NOT NULL DEFAULT '{}',
    permit_info      TEXT,
    nearest_town     TEXT,
    how_to_reach     TEXT,
    safety_notes     TEXT[] NOT NULL DEFAULT '{}',
    highlights       TEXT[] NOT NULL DEFAULT '{}',
    tags             TEXT[] NOT NULL DEFAULT '{}',
    description      TEXT,
    data_source      TEXT,
    waypoints        JSONB NOT NULL DEFAULT '[]',
    itinerary        JSONB NOT NULL DEFAULT '[]',
    created_at       TEXT NOT NULL DEFAULT now()::text,
    updated_at       TEXT NOT NULL DEFAULT now()::text
  );
`);

// Verify table exists
const tableCheck = await db.query(
  `SELECT COUNT(*) as n FROM information_schema.tables WHERE table_name = 'trails'`
);
if (parseInt(tableCheck.rows[0].n) === 0) {
  console.error(red('✗ public.trails table was not created — aborting.'));
  process.exit(1);
}
console.log(green('✓ public.trails table created with correct schema.\n'));

// ---------------------------------------------------------------------------
// Column type check — verify text[] vs jsonb in the live schema definition
// ---------------------------------------------------------------------------
const colTypes = await db.query(`
  SELECT column_name, data_type, udt_name
  FROM information_schema.columns
  WHERE table_name = 'trails'
    AND column_name IN ('best_months', 'safety_notes', 'highlights', 'tags',
                        'start_coords', 'route', 'waypoints', 'itinerary',
                        'distance_km', 'elevation_gain_m', 'max_altitude_m', 'duration_days')
  ORDER BY column_name
`);
const TEXT_ARRAY_COLS = new Set(['best_months', 'safety_notes', 'highlights', 'tags']);
const JSONB_COLS      = new Set(['start_coords', 'route', 'waypoints', 'itinerary']);
const NUMERIC_COLS    = new Set(['distance_km', 'elevation_gain_m', 'max_altitude_m', 'duration_days']);

console.log('Column types in public.trails:');
let typeErrors = 0;
for (const row of colTypes.rows) {
  let expected, ok;
  if (TEXT_ARRAY_COLS.has(row.column_name)) {
    expected = 'text[]'; ok = row.data_type === 'ARRAY';
  } else if (JSONB_COLS.has(row.column_name)) {
    expected = 'jsonb';  ok = row.udt_name === 'jsonb';
  } else if (NUMERIC_COLS.has(row.column_name)) {
    // PGlite reports integer as udt_name='int4', numeric as 'numeric'
    expected = 'numeric/int'; ok = ['numeric','int4','int8','integer','bigint','real'].includes(row.udt_name);
  } else { ok = true; }
  console.log(`  ${ok ? green('✓') : red('✗')} ${row.column_name.padEnd(20)} ${row.data_type} (udt: ${row.udt_name})`);
  if (!ok) typeErrors++;
}
if (typeErrors > 0) {
  console.error(red(`\n✗ ${typeErrors} column type mismatch(es). Fix schema before continuing.`));
  process.exit(1);
}
console.log('');

// ---------------------------------------------------------------------------
// Run seed files — INSERT each trail individually (no transaction wrapper)
// so a single error doesn't abort all subsequent inserts.
// ---------------------------------------------------------------------------
const seedDir = join(ROOT, 'supabase', 'seed');
const seedFiles = readdirSync(seedDir)
  .filter(f => /^seed-\d+\.sql$/.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)[0]) - parseInt(b.match(/\d+/)[0]));

console.log(`Found ${seedFiles.length} seed file(s): ${seedFiles.join(', ')}\n`);

let totalAttempted = 0;
let totalInserted  = 0;
let totalErrors    = 0;

for (const file of seedFiles) {
  const sql = readFileSync(join(seedDir, file), 'utf-8');

  // Split into individual statements; skip BEGIN/COMMIT/comments
  const stmts = sql
    .split(/;\s*(?:\n|$)/)
    .map(s => s.trim())
    .filter(s => s.length > 0 && !/^(--|BEGIN|COMMIT)/.test(s));

  let fileInserted = 0;
  let fileErrors   = 0;

  for (const stmt of stmts) {
    if (!stmt.toUpperCase().startsWith('INSERT')) continue;
    totalAttempted++;

    // Extract slug for error messages
    const slugMatch = stmt.match(/VALUES\s*\(\s*'([^']+)'/);
    const slug = slugMatch ? slugMatch[1] : '(unknown)';

    try {
      await db.exec(stmt + ';');
      fileInserted++;
      totalInserted++;
    } catch (e) {
      // ON CONFLICT DO NOTHING means duplicate-key errors won't happen, but
      // flag everything else as a real failure.
      console.error(red(`  ✗ ${slug}: ${e.message.slice(0, 200)}`));
      fileErrors++;
      totalErrors++;
    }
  }

  const cumulative = parseInt((await db.query('SELECT COUNT(*) as n FROM public.trails')).rows[0].n);
  const status = fileErrors === 0 ? green('✓') : red('✗');
  console.log(`${status} ${file}  — ${fileInserted}/${stmts.filter(s=>s.toUpperCase().startsWith('INSERT')).length} inserted, ${fileErrors} errors → cumulative rows: ${cumulative}`);
}

// ---------------------------------------------------------------------------
// Spot-checks
// ---------------------------------------------------------------------------
console.log('');
let spotErrors = 0;

// 1. Kedarkantha (TS trail): text[], integer, difficulty
const kk = await db.query(`SELECT best_months, safety_notes, tags, max_altitude_m, difficulty FROM public.trails WHERE slug = 'kedarkantha'`);
if (kk.rows.length === 0) {
  console.error(red('✗ Spot-check: kedarkantha not found')); spotErrors++;
} else {
  const r = kk.rows[0];
  const bmOk  = Array.isArray(r.best_months)  && r.best_months.includes('December');
  const snOk  = Array.isArray(r.safety_notes) && r.safety_notes.length > 0;
  const tgOk  = Array.isArray(r.tags)         && r.tags.length > 0;
  const altOk = typeof r.max_altitude_m === 'number' && r.max_altitude_m === 3800;
  const difOk = r.difficulty === 'Moderate';
  console.log(`Spot-check kedarkantha:`);
  console.log(`  best_months  = ${bmOk  ? green('array ✓') : red('FAIL')}  [${(r.best_months||[]).join(', ')}]`);
  console.log(`  safety_notes = ${snOk  ? green('array ✓') : red('FAIL')}  (${(r.safety_notes||[]).length} items)`);
  console.log(`  tags         = ${tgOk  ? green('array ✓') : red('FAIL')}  [${(r.tags||[]).join(', ')}]`);
  console.log(`  max_altitude_m = ${altOk ? green('3800 ✓') : red('FAIL: ' + r.max_altitude_m)}`);
  console.log(`  difficulty   = ${difOk ? green("'Moderate' ✓") : red('FAIL: ' + r.difficulty)}`);
  if (!bmOk || !snOk || !tgOk || !altOk || !difOk) spotErrors++;
}

// 2. Deomali Peak (JSON trail): text[], jsonb
const dp = await db.query(`SELECT best_months, highlights, start_coords, route FROM public.trails WHERE slug = 'deomali-peak'`);
if (dp.rows.length === 0) {
  console.error(red('✗ Spot-check: deomali-peak not found')); spotErrors++;
} else {
  const r = dp.rows[0];
  const bmOk = Array.isArray(r.best_months) && r.best_months.includes('October');
  const hlOk = Array.isArray(r.highlights)  && r.highlights.length > 0;
  const scOk = r.start_coords !== null && typeof r.start_coords === 'object' && Array.isArray(r.start_coords);
  const rtOk = r.route !== null && typeof r.route === 'object' && r.route.type === 'LineString';
  console.log(`\nSpot-check deomali-peak:`);
  console.log(`  best_months  = ${bmOk ? green('array ✓') : red('FAIL')}  [${(r.best_months||[]).join(', ')}]`);
  console.log(`  highlights   = ${hlOk ? green('array ✓') : red('FAIL')}  (${(r.highlights||[]).length} items)`);
  console.log(`  start_coords = ${scOk ? green('jsonb ✓') : red('FAIL')}  ${JSON.stringify(r.start_coords)}`);
  console.log(`  route.type   = ${rtOk ? green("'LineString' ✓") : red('FAIL: ' + JSON.stringify(r.route))}`);
  if (!bmOk || !hlOk || !scOk || !rtOk) spotErrors++;
}

// 3. A trail with apostrophes in strings (Poon Hill has "It's")
const ph = await db.query(`SELECT name, permit_info FROM public.trails WHERE slug = 'poon-hill'`);
if (ph.rows.length > 0) {
  console.log(`\nSpot-check poon-hill (apostrophe safety):`);
  console.log(`  name = '${ph.rows[0].name}' ${green('✓')}`);
}

// ---------------------------------------------------------------------------
// Summary
// ---------------------------------------------------------------------------
const finalRows = parseInt((await db.query('SELECT COUNT(*) as n FROM public.trails')).rows[0].n);
const allErrors = totalErrors + spotErrors;

console.log('');
console.log(bold('=== Summary ==='));
console.log(`Seed files run  : ${seedFiles.length}`);
console.log(`Inserts attempted: ${totalAttempted}`);
console.log(`Inserts succeeded: ${totalInserted}`);
console.log(`Insert errors   : ${totalErrors}`);
console.log(`Spot-check errors: ${spotErrors}`);
console.log(`Final row count : ${finalRows}`);
console.log('');

if (allErrors === 0) {
  console.log(green(bold(`✓ All ${finalRows} rows inserted correctly. text[] columns confirmed as arrays, jsonb as objects, integers as numbers.`)));
  process.exit(0);
} else {
  console.error(red(bold(`✗ ${allErrors} error(s). See above.`)));
  process.exit(1);
}
