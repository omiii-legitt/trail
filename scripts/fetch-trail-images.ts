/**
 * Fetch trail hero images from Wikimedia Commons.
 * Usage: npx tsx scripts/fetch-trail-images.ts [--trail=slug]
 *
 * Key design decisions:
 * - extmetadata fields are OBJECTS {value,source,hidden} — always read .value
 * - Only free licenses: CC0, CC BY*, CC BY-SA* (any version), public domain
 * - Rejects NC, ND, GFDL-only, maps, logos, diagrams, flags, SVG
 * - Tries up to 3 query variants per trail, stops at first good result
 * - Scores candidates: title/desc/category relevance + landscape ratio + size
 * - Caches raw API responses in .cache/wikimedia/ to avoid re-fetching
 * - Outputs supabase/images.sql for review before pasting into Supabase
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { createHash } from 'crypto';
import { trails } from '../data/trails';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
// tsx runs as ESM — __dirname is undefined; derive it from import.meta.url
// but tsx in CJS compat mode gives __dirname as '.'; use process.cwd() instead
const ROOT = process.cwd();
const CACHE_DIR = join(ROOT, '.cache', 'wikimedia');
const SQL_OUT   = join(ROOT, 'supabase', 'images.sql');
const DELAY_MS  = 220;
const UA = 'TrailExplorer/2.0 (trail-aoqh.vercel.app; image-fetch-script)';

// Which trail to debug (--trail=slug), or all if omitted
const targetSlug = process.argv.find(a => a.startsWith('--trail='))?.split('=')[1];

mkdirSync(CACHE_DIR, { recursive: true });

// ---------------------------------------------------------------------------
// License helpers
// ---------------------------------------------------------------------------
const LICENSE_ALLOW = ['cc0', 'cc-by', 'cc by', 'cc-by-sa', 'cc by-sa', 'public domain', 'pd '];
const LICENSE_DENY  = ['nc', 'nd', 'gfdl'];

function isFreeLicense(raw: string | undefined): boolean {
  if (!raw) return false;
  const l = raw.trim().toLowerCase();
  if (LICENSE_DENY.some(d => l.includes(d))) return false;
  return LICENSE_ALLOW.some(a => l.startsWith(a) || l.includes(a));
}

// ---------------------------------------------------------------------------
// File-name / category rejection list
// ---------------------------------------------------------------------------
// Keywords that suggest animals, birds, insects, plants, mushrooms, signboards,
// maps, logos, diagrams, portraits, interiors or close-up objects. Matched
// case-insensitively against the file title and its Commons categories.
export const REJECT_KEYWORDS = [
  'bird', 'yak', 'cow', 'buffalo', 'mushroom', 'fungus', 'board', 'signboard',
  'sign', 'map', 'logo', 'flag', 'diagram', 'interior', 'statue', 'idol',
  'portrait', 'insect', 'butterfly', 'flower', 'macro', 'close-up', 'closeup',
  'plant', 'lizard', 'snake', 'animal',
  // earlier heuristic rejects, kept for parity
  'icon', '.svg', 'route', 'plan', 'banner', 'coat_of_arms', 'emblem',
];

/** True when the file title or any category string contains a reject keyword. */
export function shouldRejectImage(title: string, categories: string[]): boolean {
  const text = `${title} ${categories.join(' ')}`.toLowerCase();
  return REJECT_KEYWORDS.some((k) => text.includes(k));
}

/** Slugs that must never get a photo (bad/no usable Commons imagery). */
export const SKIP_SLUGS = new Set([
  'kudremukh', 'velliangiri-hills', 'kolukkumalai', 'anamudi',
  'annapurna-circuit', 'khopra-danda',
]);

// Minimum acceptable original width, and required landscape orientation.
const MIN_WIDTH = 1600;

// ---------------------------------------------------------------------------
// HTML stripping + entity decoding
// ---------------------------------------------------------------------------
function stripHtml(s: string | undefined): string {
  if (!s) return '';
  return s
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------------------------------------------------------------------------
// URL cleaning (remove utm_* params)
// ---------------------------------------------------------------------------
function cleanUrl(url: string): string {
  try {
    const u = new URL(url);
    // Remove all utm_* tracking parameters
    const keysToDelete = [...u.searchParams.keys()].filter(k => k.startsWith('utm'));
    keysToDelete.forEach(k => u.searchParams.delete(k));
    // If no query params remain, return clean URL
    if (u.search === '?') u.search = '';
    return u.toString();
  } catch { return url; }
}

// ---------------------------------------------------------------------------
// Relevance scoring
// ---------------------------------------------------------------------------
function score(
  title: string,
  desc: string,
  cats: string,
  keywords: string[],
  w: number,
  h: number,
): number {
  const text = (title + ' ' + desc + ' ' + cats).toLowerCase();
  let s = 0;
  for (const kw of keywords) {
    if (text.includes(kw.toLowerCase())) s += 2;
  }
  // Prefer landscape
  if (w > 0 && h > 0 && w >= h * 1.1) s += 1;
  // Prefer decent resolution
  if (w >= 1600) s += 2;
  else if (w >= 800) s += 1;
  return s;
}

// ---------------------------------------------------------------------------
// extmetadata field extraction helper
// ---------------------------------------------------------------------------
interface EMField { value?: string; source?: string; hidden?: string }
function emValue(field: EMField | string | undefined): string {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field.value ?? '';
}

// ---------------------------------------------------------------------------
// API types
// ---------------------------------------------------------------------------
interface ImageInfo {
  url: string;
  thumburl?: string;
  width: number;
  height: number;
  mediatype?: string;
  descriptionurl?: string;
  extmetadata?: Record<string, EMField | string | undefined>;
}
interface CommonsPage {
  title: string;
  index?: number;
  imageinfo?: ImageInfo[];
}
interface CommonsResponse {
  query?: { pages?: Record<string, CommonsPage> };
}

// ---------------------------------------------------------------------------
// Fetch with caching, retry, rate-limit handling
// ---------------------------------------------------------------------------
async function fetchCached(url: string): Promise<CommonsResponse | null> {
  // Use a short hash key to stay well within Windows MAX_PATH (260 chars)
  const hash = createHash('md5').update(url).digest('hex').substring(0, 16);
  const cacheKey = `wikimedia_${hash}.json`;
  const cachePath = join(CACHE_DIR, cacheKey);
  if (existsSync(cachePath)) {
    return JSON.parse(readFileSync(cachePath, 'utf-8')) as CommonsResponse;
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const resp = await fetch(url, {
        headers: { 'User-Agent': UA },
        signal: AbortSignal.timeout(20000),
      });
      if (resp.status === 429) {
        const wait = (attempt * 2000) + 1000;
        console.warn(`  429 rate-limited, waiting ${wait}ms...`);
        await delay(wait);
        continue;
      }
      if (resp.status >= 500) {
        const wait = attempt * 1500;
        console.warn(`  ${resp.status} server error, waiting ${wait}ms...`);
        await delay(wait);
        continue;
      }
      if (!resp.ok) return null;
      const data = await resp.json() as CommonsResponse;
      writeFileSync(cachePath, JSON.stringify(data), 'utf-8');
      return data;
    } catch (err) {
      if (attempt === 3) { console.warn(`  Fetch failed: ${(err as Error).message}`); return null; }
      await delay(attempt * 1200);
    }
  }
  return null;
}

function delay(ms: number) { return new Promise<void>(r => setTimeout(r, ms)); }

// ---------------------------------------------------------------------------
// Build query variants for a trail
// ---------------------------------------------------------------------------
function queryVariants(name: string, region: string, country: string): string[] {
  const stripped = name
    .replace(/\bTrek\b|\bTrail\b|\bFort\b|\bRegion\b|\bPeak\b|\bPass\b|\bLake\b|\bWaterfall\b/gi, '')
    .replace(/\s+/g, ' ').trim();
  return [
    `${name} ${region}`,
    `${stripped} ${region}`,
    `${name} ${country}`,
    stripped,
  ].filter((v, i, a) => v.trim().length > 2 && a.indexOf(v) === i);
}

// ---------------------------------------------------------------------------
// Search one query, return best candidate or null
// ---------------------------------------------------------------------------
interface Candidate {
  url: string;
  thumbUrl: string;
  thumb640: string;
  author: string;
  license: string;
  pageUrl: string;
  title: string;
  score: number;
  rejectReason?: string;
}

async function searchQuery(
  q: string,
  keywords: string[],
  verbose: boolean,
): Promise<Candidate | null> {
  const params = new URLSearchParams({
    action:       'query',
    generator:    'search',
    gsrsearch:    q,
    gsrnamespace: '6',
    gsrlimit:     '20',
    prop:         'imageinfo',
    iiprop:       'url|extmetadata|mediatype|size',
    iiurlwidth:   '1600',
    format:       'json',
    origin:       '*',
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params}`;
  const data = await fetchCached(url);
  if (!data?.query?.pages) return null;

  const pages = Object.values(data.query.pages) as CommonsPage[];
  // Sort by index (relevance rank)
  pages.sort((a, b) => (a.index ?? 999) - (b.index ?? 999));

  const candidates: Candidate[] = [];

  for (const page of pages) {
    const ii = page.imageinfo?.[0];
    if (!ii) continue;

    const title = page.title;
    const mt = ii.mediatype ?? '';
    const w = ii.width ?? 0;
    const h = ii.height ?? 0;
    const em = ii.extmetadata ?? {};

    const licRaw = emValue(em.LicenseShortName);
    const author = stripHtml(emValue(em.Artist));
    const descHtml = emValue(em.ImageDescription);
    const cats = emValue(em.Categories);
    const catList = cats ? cats.split('|').map((c) => c.trim()).filter(Boolean) : [];

    // --- Reject checks ---
    let reject: string | null = null;

    if (mt !== 'BITMAP') { reject = `mediatype=${mt}`; }
    else if (shouldRejectImage(title, catList)) { reject = `keyword reject: ${title.substring(0, 60)}`; }
    else if (!(w > h)) { reject = `portrait/square orientation: ${w}x${h}`; }
    else if (w < MIN_WIDTH) { reject = `too small (<${MIN_WIDTH}px): ${w}x${h}`; }
    else {
      if (!isFreeLicense(licRaw)) { reject = `license: "${licRaw}"`; }
    }

    const imgScore = reject ? 0 : score(title, stripHtml(descHtml), cats, keywords, w, h);

    if (verbose) {
      console.log(`    [${page.index ?? '?'}] ${title.substring(0, 55)}`);
      console.log(`        ${w}x${h} ${mt} | license="${licRaw}" | score=${imgScore}`);
      if (reject) console.log(`        REJECT: ${reject}`);
    }

    if (!reject) {
      const rawUrl = cleanUrl(ii.url);
      const thumbUrl = cleanUrl(ii.thumburl ?? ii.url);
      // Build 640px thumb: replace /{width}px- in thumb URL
      const thumb640 = thumbUrl.replace(/\/\d+px-/, '/640px-');
      const descUrl = ii.descriptionurl ?? `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`;
      candidates.push({
        url: rawUrl, thumbUrl, thumb640,
        author,
        license: licRaw,
        pageUrl: descUrl,
        title,
        score: imgScore,
      });
    }
  }

  if (candidates.length === 0) return null;
  // Pick highest score (ties broken by index / order)
  candidates.sort((a, b) => b.score - a.score);
  return candidates[0];
}

// ---------------------------------------------------------------------------
// Process one trail
// ---------------------------------------------------------------------------
async function processTrail(
  trail: (typeof trails)[0],
  verbose: boolean,
): Promise<{ slug: string; name: string; found: boolean; candidate?: Candidate; queryUsed?: string; skipReason?: string }> {
  const keywords = [
    trail.name, trail.region, trail.country,
    trail.name.split(' ')[0], trail.region.split(' ')[0],
  ].map(s => s.toLowerCase()).filter(s => s.length > 2);

  const variants = queryVariants(trail.name, trail.region, trail.country);

  for (const q of variants) {
    if (verbose) console.log(`  Query: "${q}"`);
    await delay(DELAY_MS);
    const result = await searchQuery(q, keywords, verbose);
    if (result && result.score > 0) {
      return { slug: trail.slug, name: trail.name, found: true, candidate: result, queryUsed: q };
    }
  }
  return { slug: trail.slug, name: trail.name, found: false, skipReason: 'no matching photo found across all query variants' };
}

// ---------------------------------------------------------------------------
// SQL helpers
// ---------------------------------------------------------------------------
function esc(s: string): string { return s.replace(/'/g, "''"); }

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
(async () => {
  const toProcess = targetSlug
    ? trails.filter(t => t.slug === targetSlug)
    : trails;

  if (toProcess.length === 0) {
    console.error(`No trail found with slug "${targetSlug}"`);
    process.exit(1);
  }

  const verbose = !!(targetSlug);
  const results: Awaited<ReturnType<typeof processTrail>>[] = [];
  let found = 0, skipped = 0;

  for (const trail of toProcess) {
    if (SKIP_SLUGS.has(trail.slug)) {
      results.push({ slug: trail.slug, name: trail.name, found: false, skipReason: 'slug on SKIP list — must never get a photo' });
      skipped++;
      if (!verbose) console.log(`SKIP  slug on SKIP list`);
      continue;
    }
    if (verbose) console.log(`\n=== ${trail.name} (${trail.slug}) ===`);
    else process.stdout.write(`  ${trail.slug.padEnd(35)} `);

    const r = await processTrail(trail, verbose);
    results.push(r);

    if (r.found) {
      found++;
      if (!verbose) console.log(`OK  score=${r.candidate!.score} | ${r.candidate!.license} | ${r.candidate!.title.substring(0, 50)}`);
    } else {
      skipped++;
      if (!verbose) console.log(`SKIP  ${r.skipReason}`);
    }
  }

  // SQL
  const sqlLines = [
    '-- Trail images from Wikimedia Commons (free licenses only).',
    '-- Review before running. Run migration-add-image-columns.sql first.',
    '',
  ];
  for (const r of results) {
    if (!r.found || !r.candidate) continue;
    const c = r.candidate;
    sqlLines.push(
      `UPDATE trails SET`,
      `  image_url        = $$${c.url}$$,`,
      `  image_thumb_url  = $$${c.thumbUrl}$$,`,
      `  image_credit     = '${esc(c.author)}',`,
      `  image_license    = '${esc(c.license)}',`,
      `  image_source_url = $$${c.pageUrl}$$`,
      `WHERE slug = '${esc(r.slug)}';`,
      '',
    );
  }

  if (!targetSlug) {
    writeFileSync(SQL_OUT, sqlLines.join('\n'), 'utf-8');
    console.log(`\nSQL written to supabase/images.sql`);
  }

  // Summary report
  console.log('\n=== Summary ===');
  console.log(`Found: ${found} | Skipped: ${skipped} | Total: ${toProcess.length}`);
  const pct = Math.round(found / toProcess.length * 100);
  console.log(`Match rate: ${pct}%`);

  if (!targetSlug) {
    console.log('\nPer-trail:');
    for (const r of results) {
      const status = r.found
        ? `OK   score=${r.candidate!.score} q="${r.queryUsed}" | ${r.candidate!.license}`
        : `SKIP  ${r.skipReason}`;
      console.log(`  ${r.slug.padEnd(38)} ${status}`);
    }
    if (pct < 50) {
      console.log('\nWARNING: fewer than 50% matched. Run with --trail=<slug> to debug individual trails.');
    }
  }
})();
