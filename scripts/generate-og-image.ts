/**
 * scripts/generate-og-image.ts
 *
 * Generates public/og.png — a reproducible 1200x630 Open Graph image built
 * from the self-hosted approved hero photo (public/trail-photos/kedarkantha.webp)
 * with the app name and tagline composited over a dark gradient band.
 *
 * Usage: npx tsx scripts/generate-og-image.ts
 */

import path from 'node:path';
import sharp from 'sharp';

const WORKSPACE = path.resolve(__dirname, '..');
const SOURCE_PHOTO = path.join(WORKSPACE, 'public', 'trail-photos', 'kedarkantha.webp');
const OUTPUT_FILE = path.join(WORKSPACE, 'public', 'og.png');

const WIDTH = 1200;
const HEIGHT = 630;
const APP_NAME = 'Trail Explorer';
const TAGLINE = "Discover India &amp; Nepal's greatest hiking trails.";

// SVG overlay: full-canvas scrim plus a bottom gradient band holding the
// app name and tagline, so the text stays legible over any photo.
const overlaySvg = Buffer.from(
  `<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="band" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1f16" stop-opacity="0"/>
        <stop offset="0.45" stop-color="#0b1f16" stop-opacity="0.72"/>
        <stop offset="1" stop-color="#0b1f16" stop-opacity="0.95"/>
      </linearGradient>
      <linearGradient id="scrim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0b1f16" stop-opacity="0.25"/>
        <stop offset="1" stop-color="#0b1f16" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#scrim)"/>
    <rect y="${HEIGHT - 250}" width="${WIDTH}" height="250" fill="url(#band)"/>
    <text x="72" y="${HEIGHT - 132}" font-family="Arial, Helvetica, sans-serif"
          font-size="84" font-weight="700" fill="#ffffff"
          letter-spacing="1">${APP_NAME}</text>
    <text x="72" y="${HEIGHT - 74}" font-family="Arial, Helvetica, sans-serif"
          font-size="34" font-weight="400" fill="#d7e4dd"
          letter-spacing="0.5">${TAGLINE}</text>
  </svg>`,
);

async function main() {
  const base = await sharp(SOURCE_PHOTO)
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' })
    .toBuffer();

  await sharp(base)
    .composite([{ input: overlaySvg }])
    .png()
    .toFile(OUTPUT_FILE);

  const meta = await sharp(OUTPUT_FILE).metadata();
  console.log(`Wrote ${OUTPUT_FILE} (${meta.width}x${meta.height})`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
