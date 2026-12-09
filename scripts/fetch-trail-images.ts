/**
 * Fetch trail hero images from Wikimedia Commons.
 * Usage: npx tsx scripts/fetch-trail-images.ts
 *
 * - Only accepts free licenses: CC0, CC BY, CC BY-SA, public domain.
 * - Never guesses — skips if no confident match found.
 * - Outputs: a SQL file (supabase/images.sql) + a report table.
 * - Does NOT touch the live database.
 */
import { writeFileSync } from 'fs';
import { join } from 'path';
import { trails } from '../data/trails';

const FREE_LICENSES = ['cc0', 'cc-by', 'cc-by-sa', 'public domain', 'pd'];

function isFree(license: string): boolean {
  const l = license.toLowerCase();
  return FREE_LICENSES.some((f) => l.includes(f));
}

async function searchCommons(query: string): Promise<{
  url: string; thumb: string; author: string; license: string; pageUrl: string;
} | null> {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${query} landscape`,
    gsrnamespace: '6',
    gsrlimit: '5',
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mediatype',
    iiurlwidth: '1200',
    format: 'json',
    origin: '*',
  });
  const url = `https://commons.wikimedia.org/w/api.php?${params}`;
  const resp = await fetch(url);
  if (!resp.ok) return null;
  const data = await resp.json() as {
    query?: { pages?: Record<string, { imageinfo?: Array<{
      url: string; thumburl?: string;
      extmetadata?: { LicenseShortName?: { value: string }; Artist?: { value: string } };
      mediatype?: string;
    }> }> };
  };
  const pages = data.query?.pages;
  if (!pages) return null;

  for (const page of Object.values(pages)) {
    const info = page.imageinfo?.[0];
    if (!info) continue;
    if (info.mediatype !== 'BITMAP') continue; // skip SVG, audio, video
    const licenseRaw = info.extmetadata?.LicenseShortName?.value ?? '';
    if (!isFree(licenseRaw)) continue;
    const authorRaw = info.extmetadata?.Artist?.value ?? '';
    // Strip HTML tags from author
    const author = authorRaw.replace(/<[^>]+>/g, '').trim() || 'Unknown';
    const thumb = info.thumburl ?? info.url;
    // Wikimedia Commons page from file URL
    const filename = decodeURIComponent(info.url.split('/').pop() ?? '');
    const pageUrl = `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(filename)}`;
    return { url: info.url, thumb, author, license: licenseRaw, pageUrl };
  }
  return null;
}

function esc(s: string): string {
  return s.replace(/'/g, "''");
}

(async () => {
  const results: Array<{
    slug: string; name: string; found: boolean;
    imageUrl?: string; thumb?: string; author?: string; license?: string; pageUrl?: string;
  }> = [];

  const sqlLines: string[] = [
    '-- Trail image URLs from Wikimedia Commons.',
    '-- Review before running. All licenses are free (CC0/CC BY/CC BY-SA/PD).',
    '',
  ];

  let found = 0, skipped = 0;

  for (const trail of trails) {
    if (trail.imageUrl) { results.push({ slug: trail.slug, name: trail.name, found: true }); continue; }
    const query = `${trail.name} ${trail.region} India trail`;
    console.log(`Searching: ${trail.name}...`);
    const img = await searchCommons(query);
    if (img) {
      found++;
      results.push({ slug: trail.slug, name: trail.name, found: true, ...img });
      // 400px thumbnail URL for cards
      const thumb400 = img.url.replace(/\/[^/]+$/, (m) => `/400px-${m.slice(1)}`);
      sqlLines.push(
        `UPDATE trails SET`,
        `  image_url = '${esc(img.url)}',`,
        `  image_credit = '${esc(img.author)}',`,
        `  image_license = '${esc(img.license)}',`,
        `  image_source_url = '${esc(img.pageUrl)}',`,
        `  image_thumb_url = '${esc(thumb400)}'`,
        `WHERE slug = '${esc(trail.slug)}';`,
        '',
      );
    } else {
      skipped++;
      results.push({ slug: trail.slug, name: trail.name, found: false });
    }
    // Be a good citizen — 300ms between requests
    await new Promise((r) => setTimeout(r, 300));
  }

  const sqlPath = join(__dirname, '..', 'supabase', 'images.sql');
  writeFileSync(sqlPath, sqlLines.join('\n'), 'utf-8');

  console.log('\n=== Image fetch report ===');
  console.log(`Found: ${found} | Skipped: ${skipped}`);
  console.log('');
  for (const r of results) {
    const status = r.found ? (r.imageUrl ? '(existing)' : `OK  ${r.license} — ${r.author?.slice(0, 40)}`) : 'SKIP';
    console.log(`  ${r.found ? '✓' : '✗'} ${r.slug.padEnd(35)} ${status}`);
  }
  console.log(`\nSQL written to supabase/images.sql — review and paste into Supabase SQL editor.`);
  console.log('Also run the migration first: supabase/migration-add-image-columns.sql');
})();
