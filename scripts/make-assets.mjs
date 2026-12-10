// Generates static favicons and the Open Graph share image from local sources.
// Run with: node scripts/make-assets.mjs
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');

const svg = await readFile(path.join(pub, 'favicon.svg'));

for (const [name, size] of [
  ['favicon-32.png', 32],
  ['favicon-192.png', 192],
  ['favicon-512.png', 512],
  ['apple-touch-icon.png', 180],
]) {
  await sharp(svg, { density: 600 }).resize(size, size).png().toFile(path.join(pub, name));
  console.log('wrote', name);
}

const hero = path.join(root, 'src/assets/images/hero-karakoram.jpg');

const overlay = (w, h) => Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#0e2925" stop-opacity="0.96"/>
      <stop offset="0.58" stop-color="#0e2925" stop-opacity="0.82"/>
      <stop offset="1" stop-color="#0e2925" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stop-color="#0e2925" stop-opacity="0"/>
      <stop offset="1" stop-color="#0e2925" stop-opacity="0.9"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#shade)"/>
  <rect width="${w}" height="${h}" fill="url(#bottom)"/>
  <circle cx="103" cy="104" r="27" fill="none" stroke="#FAF8F3" stroke-opacity="0.5" stroke-width="1.6"/>
  <path d="M86 116 95 100l6 10 4.5-7 13 14" fill="none" stroke="#FAF8F3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M88 122c6-4 20-4 27 0" fill="none" stroke="#C89B50" stroke-width="2" stroke-linecap="round"/>
  <text x="150" y="100" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="7" fill="#FAF8F3">MR TOURS</text>
  <text x="150" y="125" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" letter-spacing="4.2" fill="#C89B50">RENT A CAR · FAISALABAD</text>
  <text x="72" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="74" font-weight="700" fill="#FAF8F3">Explore Pakistan.</text>
  <text x="72" y="412" font-family="Georgia, 'Times New Roman', serif" font-size="74" font-style="italic" fill="#E3C48C">Travel in comfort.</text>
  <rect x="72" y="466" width="56" height="2" fill="#C89B50"/>
  <text x="72" y="512" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#FAF8F3" fill-opacity="0.82">Car rental &amp; Northern Pakistan tours</text>
  <text x="72" y="562" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" letter-spacing="3.4" fill="#FAF8F3" fill-opacity="0.55">HUNZA · SKARDU · NARAN · SWAT · FAIRY MEADOWS</text>
</svg>`);

await sharp(hero)
  .resize(1200, 630, { fit: 'cover', position: 'attention' })
  .modulate({ brightness: 0.92 })
  .composite([{ input: overlay(1200, 630), top: 0, left: 0 }])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(pub, 'og-image.jpg'));

console.log('wrote og-image.jpg');
