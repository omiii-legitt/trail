/**
 * scripts/localize-trail-photos.ts
 *
 * Downloads original Wikimedia photos for every trail that has an image_url,
 * processes them with sharp, and writes:
 *   public/trail-photos/<slug>.webp        — 1600px wide, quality 78
 *   public/trail-photos/<slug>-thumb.webp  — 480px wide, quality 72
 *
 * Also emits supabase/photos-local.sql with UPDATE statements to point
 * image_url / image_thumb_url at the local files.
 *
 * Usage: npx tsx scripts/localize-trail-photos.ts
 */

import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import http from 'node:http';
import sharp from 'sharp';

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const WORKSPACE = path.resolve(__dirname, '..');
const CACHE_DIR = path.join(WORKSPACE, '.cache', 'trail-photos');
const OUTPUT_DIR = path.join(WORKSPACE, 'public', 'trail-photos');
const SQL_OUT = path.join(WORKSPACE, 'supabase', 'photos-local.sql');
const SQL_SOURCE = path.join(WORKSPACE, 'supabase', 'images.sql');

const USER_AGENT = 'TrailExplorer/1.0 (https://trail-aoqh.vercel.app)';
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 2000;
const FULL_WIDTH = 1600;
const FULL_QUALITY = 78;
const THUMB_WIDTH = 480;
const THUMB_QUALITY = 72;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface TrailPhoto {
  slug: string;
  imageUrl: string;
}

interface Result {
  slug: string;
  status: 'ok' | 'failed' | 'skipped';
  reason?: string;
}

// ---------------------------------------------------------------------------
// Parse images.sql to extract slug → image_url mappings
// ---------------------------------------------------------------------------

function parseImagesSql(sqlPath: string): TrailPhoto[] {
  const content = fs.readFileSync(sqlPath, 'utf-8');
  const photos: TrailPhoto[] = [];

  // Match each UPDATE block: extract image_url value and slug
  const blockRegex = /UPDATE trails SET\s+([\s\S]*?)WHERE slug = '([^']+)'/g;
  let match: RegExpExecArray | null;

  while ((match = blockRegex.exec(content)) !== null) {
    const fields = match[1];
    const slug = match[2];

    // Extract image_url value (between $$ ... $$)
    const urlMatch = /image_url\s*=\s*\$\$([^$]+)\$\$/.exec(fields);
    if (urlMatch) {
      photos.push({ slug, imageUrl: urlMatch[1].trim() });
    }
  }

  return photos;
}

// ---------------------------------------------------------------------------
// HTTP download with retry on 429 / 5xx
// ---------------------------------------------------------------------------

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function download(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const protocol = url.startsWith('https') ? https : http;
    const req = protocol.get(
      url,
      { headers: { 'User-Agent': USER_AGENT } },
      (res) => {
        if (res.statusCode && res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          // Follow redirect once
          file.close();
          fs.unlinkSync(dest);
          download(res.headers.location, dest).then(resolve).catch(reject);
          return;
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlinkSync(dest);
          reject(new Error(`HTTP ${res.statusCode}`));
          return;
        }
        res.pipe(file);
        file.on('finish', () => file.close(() => resolve()));
        file.on('error', (err) => {
          fs.unlinkSync(dest);
          reject(err);
        });
      },
    );
    req.on('error', (err) => {
      file.close();
      try { fs.unlinkSync(dest); } catch { /* ignore */ }
      reject(err);
    });
    req.setTimeout(60000, () => {
      req.destroy();
      reject(new Error('Request timed out'));
    });
  });
}

async function downloadWithRetry(url: string, dest: string): Promise<void> {
  let lastError: Error | null = null;
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      await download(url, dest);
      return;
    } catch (err) {
      lastError = err as Error;
      const msg = lastError.message ?? '';
      // Retry on 429, 500, 502, 503, timeout
      if (attempt < MAX_RETRIES - 1 && /429|5\d\d|timed out/i.test(msg)) {
        const delay = BASE_DELAY_MS * Math.pow(2, attempt);
        console.log(`    Retrying in ${delay}ms (attempt ${attempt + 1})…`);
        await sleep(delay);
      } else {
        break;
      }
    }
  }
  throw lastError ?? new Error('Download failed');
}

// ---------------------------------------------------------------------------
// Process one trail photo
// ---------------------------------------------------------------------------

async function processTrail(photo: TrailPhoto): Promise<Result> {
  const { slug, imageUrl } = photo;
  const ext = path.extname(new URL(imageUrl).pathname) || '.jpg';
  const cacheFile = path.join(CACHE_DIR, `${slug}${ext}`);
  const fullOut = path.join(OUTPUT_DIR, `${slug}.webp`);
  const thumbOut = path.join(OUTPUT_DIR, `${slug}-thumb.webp`);

  // Skip if output files already exist
  if (fs.existsSync(fullOut) && fs.existsSync(thumbOut)) {
    console.log(`  [skip]  ${slug} (output already exists)`);
    return { slug, status: 'ok', reason: 'already exists' };
  }

  // Download to cache if not cached
  if (!fs.existsSync(cacheFile)) {
    console.log(`  [fetch] ${slug} ← ${imageUrl}`);
    try {
      await downloadWithRetry(imageUrl, cacheFile);
    } catch (err) {
      const reason = (err as Error).message ?? String(err);
      console.log(`  [fail]  ${slug}: download failed — ${reason}`);
      return { slug, status: 'failed', reason: `download: ${reason}` };
    }
  } else {
    console.log(`  [cache] ${slug}`);
  }

  // Process with sharp — failOn:'none' tolerates truncated/corrupt JPEGs
  try {
    const img = sharp(cacheFile, { failOn: 'none' });

    await img
      .clone()
      .resize({ width: FULL_WIDTH, withoutEnlargement: true })
      .webp({ quality: FULL_QUALITY })
      .toFile(fullOut);

    await sharp(cacheFile, { failOn: 'none' })
      .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
      .webp({ quality: THUMB_QUALITY })
      .toFile(thumbOut);

    console.log(`  [ok]    ${slug}`);
    return { slug, status: 'ok' };
  } catch (err) {
    const reason = (err as Error).message ?? String(err);
    console.log(`  [fail]  ${slug}: sharp error — ${reason}`);
    // Remove potentially corrupt output files
    try { if (fs.existsSync(fullOut)) fs.unlinkSync(fullOut); } catch { /* ignore */ }
    try { if (fs.existsSync(thumbOut)) fs.unlinkSync(thumbOut); } catch { /* ignore */ }
    return { slug, status: 'failed', reason: `sharp: ${reason}` };
  }
}

// ---------------------------------------------------------------------------
// Emit SQL
// ---------------------------------------------------------------------------

function emitSql(successSlugs: string[]): void {
  if (successSlugs.length === 0) {
    console.log('\nNo successful downloads — skipping SQL output.');
    return;
  }

  const lines = [
    '-- Auto-generated by scripts/localize-trail-photos.ts',
    '-- Sets image_url and image_thumb_url to self-hosted local WebP files.',
    '-- Run this AFTER migration-add-image-columns.sql.',
    '',
  ];

  for (const slug of successSlugs) {
    lines.push(`UPDATE trails SET`);
    lines.push(`  image_url       = '/trail-photos/${slug}.webp',`);
    lines.push(`  image_thumb_url = '/trail-photos/${slug}-thumb.webp'`);
    lines.push(`WHERE slug = $$${slug}$$;`);
    lines.push('');
  }

  fs.writeFileSync(SQL_OUT, lines.join('\n'), 'utf-8');
  console.log(`\nSQL written to ${SQL_OUT}`);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  // Ensure directories exist
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  if (!fs.existsSync(SQL_SOURCE)) {
    console.error(`Cannot find ${SQL_SOURCE}`);
    process.exit(1);
  }

  const photos = parseImagesSql(SQL_SOURCE);
  console.log(`Found ${photos.length} trails with image_url in images.sql\n`);

  const results: Result[] = [];

  for (const photo of photos) {
    const result = await processTrail(photo);
    results.push(result);
  }

  // Summary
  const ok = results.filter((r) => r.status === 'ok');
  const failed = results.filter((r) => r.status === 'failed');

  console.log('\n──────────────────────────────────────');
  console.log(`Total:   ${photos.length}`);
  console.log(`OK:      ${ok.length}`);
  console.log(`Failed:  ${failed.length}`);

  if (failed.length > 0) {
    console.log('\nFailed trails:');
    for (const r of failed) {
      console.log(`  ${r.slug}: ${r.reason}`);
    }
  }

  // Emit SQL for successfully processed trails
  const successSlugs = ok.map((r) => r.slug);
  emitSql(successSlugs);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
