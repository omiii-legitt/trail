/**
 * Photo review tool — generates a static, fully local HTML contact sheet of
 * every candidate trail photo, so each one can be approved or rejected before
 * the app ever shows it (see supabase/migration-image-approved.sql).
 *
 * Usage: npx tsx scripts/generate-photo-review.ts
 *
 * Data sources, in order of preference:
 *   1. supabase/images.sql            (Wikimedia URLs, credit, license)
 *   2. supabase/photos-local.sql      (self-hosted /trail-photos/*.webp rows)
 *   3. local trail data imageUrl fields (fallback)
 *
 * Output: scripts/output/photo-review.html
 * The page runs entirely in the browser: checkboxes default to unchecked, rows
 * whose file title contains a reject keyword are highlighted in red, and the
 * "Export SQL" button generates approve/reject UPDATE statements locally
 * (clipboard copy + file download). No data is sent anywhere.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { trails } from '../data/trails';

const ROOT = process.cwd();
const IMAGES_SQL = join(ROOT, 'supabase', 'images.sql');
const PHOTOS_LOCAL_SQL = join(ROOT, 'supabase', 'photos-local.sql');
const OUT_DIR = join(ROOT, 'scripts', 'output');
const OUT_FILE = join(OUT_DIR, 'photo-review.html');

// ---------------------------------------------------------------------------
// Reject keywords + SKIP slugs (kept in sync with fetch-trail-images.ts;
// duplicated here because that script runs its fetch loop on import)
// ---------------------------------------------------------------------------
const REJECT_KEYWORDS = [
  'bird', 'yak', 'cow', 'buffalo', 'mushroom', 'fungus', 'board', 'signboard',
  'sign', 'map', 'logo', 'flag', 'diagram', 'interior', 'statue', 'idol',
  'portrait', 'insect', 'butterfly', 'flower', 'macro', 'close-up', 'closeup',
  'plant', 'lizard', 'snake', 'animal',
];

const SKIP_SLUGS = new Set([
  'kudremukh', 'velliangiri-hills', 'kolukkumalai', 'anamudi',
  'annapurna-circuit', 'khopra-danda',
]);

function shouldRejectTitle(title: string): boolean {
  const t = title.toLowerCase();
  return REJECT_KEYWORDS.some((k) => t.includes(k));
}

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface ReviewRow {
  slug: string;
  name: string;
  region: string;
  fileTitle: string;
  license: string;
  credit: string;
  previewSrc: string;
  sourceUrl: string;
  flagged: boolean;
  flagReason: string;
}

// ---------------------------------------------------------------------------
// SQL parsing (shared shape for images.sql and photos-local.sql)
// ---------------------------------------------------------------------------
interface ParsedSqlRow {
  slug: string;
  image_url: string;
  image_thumb_url: string;
  image_credit: string;
  image_license: string;
  image_source_url: string;
}

function unescapeSqlLiteral(s: string): string {
  return s.replace(/''/g, "'");
}

function parseImageSql(sql: string): ParsedSqlRow[] {
  const rows: ParsedSqlRow[] = [];
  const blockRe = /UPDATE (?:public\.)?trails SET([\s\S]*?)WHERE slug = '([^']+)';/g;
  let m: RegExpExecArray | null;
  while ((m = blockRe.exec(sql)) !== null) {
    const body = m[1];
    const slug = unescapeSqlLiteral(m[2]);
    const dollar = (field: string): string => {
      const mm = body.match(new RegExp(`${field}\\s*=\\s*\\$\\$([\\s\\S]*?)\\$\\$`));
      return mm ? mm[1].trim() : '';
    };
    const quoted = (field: string): string => {
      const mm = body.match(new RegExp(`${field}\\s*=\\s*'((?:[^']|'')*)'`));
      return mm ? unescapeSqlLiteral(mm[1]) : '';
    };
    const image_url = dollar('image_url');
    if (!image_url) continue;
    rows.push({
      slug,
      image_url,
      image_thumb_url: dollar('image_thumb_url') || image_url,
      image_credit: quoted('image_credit'),
      image_license: quoted('image_license'),
      image_source_url: dollar('image_source_url'),
    });
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Preview source: local /trail-photos paths become relative file paths so the
// sheet works when opened straight from scripts/output/ on disk.
// ---------------------------------------------------------------------------
function previewSrcFor(row: ParsedSqlRow): string {
  const thumb = row.image_thumb_url || row.image_url;
  if (thumb.startsWith('/trail-photos/')) {
    return `../../public${thumb}`;
  }
  return thumb;
}

function fileTitleFor(row: ParsedSqlRow): string {
  if (row.image_source_url) {
    const idx = row.image_source_url.indexOf('File:');
    if (idx >= 0) {
      return decodeURIComponent(row.image_source_url.slice(idx + 'File:'.length));
    }
  }
  const raw = row.image_url.split('/').pop() ?? row.image_url;
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

// ---------------------------------------------------------------------------
// Build review rows
// ---------------------------------------------------------------------------
function buildRows(): { rows: ReviewRow[]; source: string } {
  const trailBySlug = new Map(trails.map((t) => [t.slug, t]));

  const sources: Array<{ path: string; label: string }> = [
    { path: IMAGES_SQL, label: 'supabase/images.sql' },
    { path: PHOTOS_LOCAL_SQL, label: 'supabase/photos-local.sql' },
  ];

  for (const { path, label } of sources) {
    if (!existsSync(path)) continue;
    const parsed = parseImageSql(readFileSync(path, 'utf-8'));
    if (parsed.length === 0) continue;
    const rows = parsed.map((p) => {
      const trail = trailBySlug.get(p.slug);
      const fileTitle = fileTitleFor(p);
      const keywordHit = shouldRejectTitle(fileTitle);
      const skipHit = SKIP_SLUGS.has(p.slug);
      return {
        slug: p.slug,
        name: trail?.name ?? p.slug,
        region: trail?.region ?? '',
        fileTitle,
        license: p.image_license,
        credit: p.image_credit,
        previewSrc: previewSrcFor(p),
        sourceUrl: p.image_source_url,
        flagged: keywordHit || skipHit,
        flagReason: skipHit
          ? 'Slug is on the SKIP list — must never get a photo'
          : keywordHit
            ? 'Filename contains a reject keyword'
            : '',
      } satisfies ReviewRow;
    });
    return { rows, source: label };
  }

  // Fallback: local trail data imageUrl fields
  const rows: ReviewRow[] = [];
  for (const t of trails) {
    if (!t.imageUrl) continue;
    const fileTitle = t.imageUrl.split('/').pop() ?? t.imageUrl;
    rows.push({
      slug: t.slug,
      name: t.name,
      region: t.region,
      fileTitle,
      license: t.imageLicense ?? '',
      credit: t.imageCredit ?? '',
      previewSrc: t.imageThumbUrl ?? t.imageUrl,
      sourceUrl: t.imageSourceUrl ?? '',
      flagged: shouldRejectTitle(fileTitle) || SKIP_SLUGS.has(t.slug),
      flagReason: SKIP_SLUGS.has(t.slug) ? 'Slug is on the SKIP list — must never get a photo' : '',
    });
  }
  return { rows, source: 'local trail data (imageUrl fields)' };
}

// ---------------------------------------------------------------------------
// HTML escaping
// ---------------------------------------------------------------------------
function escHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------------------
// HTML template
// ---------------------------------------------------------------------------
function buildHtml(rows: ReviewRow[], source: string): string {
  const cards = rows
    .map((r) => {
      const meta: string[] = [];
      if (r.region) meta.push(escHtml(r.region));
      if (r.license) meta.push(`License: ${escHtml(r.license)}`);
      if (r.credit) meta.push(`Photo: ${escHtml(r.credit)}, via Wikimedia Commons`);
      return `
      <figure class="card${r.flagged ? ' flagged' : ''}" data-slug="${escHtml(r.slug)}">
        <div class="preview">
          <img src="${escHtml(r.previewSrc)}" alt="${escHtml(r.name)}" loading="lazy" />
        </div>
        <figcaption>
          <p class="name">${escHtml(r.name)}</p>
          <p class="slug">${escHtml(r.slug)}</p>
          ${r.region ? `<p class="meta">${escHtml(r.region)}</p>` : ''}
          <p class="file" title="${escHtml(r.fileTitle)}">${escHtml(r.fileTitle)}</p>
          <p class="meta">${r.license ? `License: ${escHtml(r.license)}` : 'License: —'}</p>
          ${r.sourceUrl ? `<p class="meta"><a href="${escHtml(r.sourceUrl)}" target="_blank" rel="noopener noreferrer">source page</a></p>` : ''}
          ${r.flagged ? `<p class="flagreason">${escHtml(r.flagReason)}</p>` : ''}
          <label class="approve">
            <input type="checkbox" data-slug="${escHtml(r.slug)}" />
            Approve
          </label>
        </figcaption>
      </figure>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Trail photo review — Trail Explorer</title>
<style>
  :root { color-scheme: light; }
  body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, sans-serif; background: #f4f6f3; color: #14261a; }
  header { position: sticky; top: 0; z-index: 10; background: #0b1f14; color: #fff; padding: 0.75rem 1.25rem; display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
  header h1 { font-size: 1rem; margin: 0; font-weight: 600; }
  header .src { font-size: 0.75rem; opacity: 0.7; }
  header button { margin-left: auto; background: #E8D9B5; color: #0b1f14; border: 0; border-radius: 0.5rem; padding: 0.5rem 1rem; font-weight: 600; cursor: pointer; }
  main { padding: 1rem 1.25rem 4rem; }
  .hint { font-size: 0.8rem; color: #4a5d50; margin: 0.5rem 0 1rem; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1rem; }
  .card { margin: 0; background: #fff; border: 1px solid #d8e0d8; border-radius: 0.75rem; overflow: hidden; display: flex; flex-direction: column; }
  .card.flagged { border: 2px solid #d32f2f; background: #fff5f5; }
  .preview { width: 100%; max-width: 480px; aspect-ratio: 3 / 2; background: #e6ebe6; }
  .preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
  figcaption { padding: 0.6rem 0.75rem 0.75rem; font-size: 0.8rem; }
  .name { margin: 0 0 0.1rem; font-weight: 700; }
  .slug { margin: 0 0 0.3rem; font-family: ui-monospace, monospace; font-size: 0.72rem; color: #5b6f62; }
  .file { margin: 0.2rem 0; font-size: 0.72rem; word-break: break-all; color: #33503f; }
  .meta { margin: 0.15rem 0; color: #4a5d50; }
  .flagreason { margin: 0.3rem 0 0; color: #b71c1c; font-weight: 600; }
  .approve { display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 0.5rem; font-weight: 600; cursor: pointer; }
  #sqlout { display: none; margin-top: 1rem; width: 100%; max-width: 60rem; height: 14rem; font-family: ui-monospace, monospace; font-size: 0.8rem; }
</style>
</head>
<body>
<header>
  <h1>Trail photo review</h1>
  <span class="src">source: ${escHtml(source)} · ${rows.length} candidate photos</span>
  <button id="export" type="button">Export SQL</button>
</header>
<main>
  <p class="hint">Every photo starts unchecked. Red cards match a reject keyword in the filename or sit on the SKIP list — review those especially. “Export SQL” builds the approve/reject UPDATE statements locally in your browser; nothing is sent anywhere.</p>
  <div class="grid">
${cards}
  </div>
  <textarea id="sqlout" readonly aria-label="Generated SQL"></textarea>
  <p><a id="download" href="#" style="display:none" download="approve-photos.sql">Download approve-photos.sql</a></p>
</main>
<script>
  document.getElementById('export').addEventListener('click', function () {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('input[type=checkbox][data-slug]'));
    var approved = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.dataset.slug; });
    var rejected = boxes.filter(function (b) { return !b.checked; }).map(function (b) { return b.dataset.slug; });
    function list(slugs) { return slugs.map(function (s) { return "'" + s.replace(/'/g, "''") + "'"; }).join(', '); }
    var lines = ['-- Generated locally by scripts/output/photo-review.html',
                 '-- Run supabase/migration-image-approved.sql first.'];
    if (approved.length) lines.push('UPDATE public.trails SET image_approved = true WHERE slug IN (' + list(approved) + ');');
    if (rejected.length) lines.push('UPDATE public.trails SET image_approved = false WHERE slug IN (' + list(rejected) + ');');
    if (!approved.length && !rejected.length) lines.push('-- no candidate photos found');
    var sql = lines.join('\\n') + '\\n';
    var out = document.getElementById('sqlout');
    out.value = sql;
    out.style.display = 'block';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(sql).catch(function () { /* textarea fallback below */ });
    }
    var blob = new Blob([sql], { type: 'text/plain' });
    var dl = document.getElementById('download');
    dl.href = URL.createObjectURL(blob);
    dl.style.display = 'inline';
  });
</script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
mkdirSync(OUT_DIR, { recursive: true });
const { rows, source } = buildRows();
writeFileSync(OUT_FILE, buildHtml(rows, source), 'utf-8');

const flagged = rows.filter((r) => r.flagged).length;
console.log(`Photo review sheet written to scripts/output/photo-review.html`);
console.log(`Source: ${source}`);
console.log(`Candidates: ${rows.length} | flagged (reject keyword / SKIP list): ${flagged}`);
if (rows.length === 0) {
  console.warn('No candidate photos found — run scripts/fetch-trail-images.ts or localize-trail-photos.ts first.');
}
