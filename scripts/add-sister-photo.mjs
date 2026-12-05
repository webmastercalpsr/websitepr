#!/usr/bin/env node
// Add a sister's photo (and optionally her LinkedIn) to the Meet the Sisters page.
//
// Usage:
//   npm run add-photo -- <image-path> "<Full Name>" [linkedin-url]
//
// Example:
//   npm run add-photo -- ~/Downloads/aabha.png "Aabha Daru" https://www.linkedin.com/in/aabhadaru/
//
// What it does:
//   1. Checks the name matches a sister listed in MeetTheSisters.jsx (case-insensitive).
//   2. Center-crops the image to a square, resizes it to 600x600, and saves it as a JPEG at
//      src/assets/MeetTheSisters/<first-last>.jpg (replacing any older photo for her).
//      The page picks the file up automatically by name.
//   3. If a LinkedIn URL is given, adds or updates `linkedin: '...'` on her entry.
//
// Uses macOS's built-in `sips` for image processing, so there's nothing to install.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGE = path.join(ROOT, 'src/pages/MeetTheSisters/MeetTheSisters.jsx');
const PHOTO_DIR = path.join(ROOT, 'src/assets/MeetTheSisters');
const SIZE = 600;

const fail = (msg) => {
  console.error(`✗ ${msg}`);
  process.exit(1);
};

// Must match slugify() in MeetTheSisters.jsx.
const slugify = (name) =>
  name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const [, , rawImage, rawName, linkedin] = process.argv;
if (!rawImage || !rawName) {
  fail('Usage: npm run add-photo -- <image-path> "<Full Name>" [linkedin-url]');
}

const imagePath = path.resolve(rawImage.replace(/^~(?=\/)/, os.homedir()));
if (!fs.existsSync(imagePath)) fail(`Image not found: ${imagePath}`);
if (linkedin && !/^https:\/\/(www\.)?linkedin\.com\/in\/[^/\s]+\/?$/.test(linkedin)) {
  fail(`That doesn't look like a LinkedIn profile URL: ${linkedin}`);
}

// 1. Find the sister in the page's list.
let source = fs.readFileSync(PAGE, 'utf8');
const entryRe = /^ {2}\{ name: '((?:[^'\\]|\\.)*)'.*\},?$/gm;
const entries = [...source.matchAll(entryRe)].map((m) => ({
  line: m[0],
  name: m[1].replace(/\\'/g, "'"),
}));
const entry = entries.find((e) => e.name.toLowerCase() === rawName.trim().toLowerCase());
if (!entry) {
  const first = rawName.trim().split(/\s+/)[0].toLowerCase();
  const similar = entries.filter((e) => e.name.toLowerCase().startsWith(first)).map((e) => e.name);
  fail(
    `No sister named "${rawName}" in MeetTheSisters.jsx.` +
      (similar.length ? ` Did you mean: ${similar.join(', ')}?` : '')
  );
}

// 2. Crop, resize and save the photo.
const slug = slugify(entry.name);
fs.mkdirSync(PHOTO_DIR, { recursive: true });
for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
  fs.rmSync(path.join(PHOTO_DIR, `${slug}.${ext}`), { force: true });
}
const out = path.join(PHOTO_DIR, `${slug}.jpg`);

const sips = (...args) => execFileSync('sips', args, { encoding: 'utf8' });
const dims = sips('-g', 'pixelWidth', '-g', 'pixelHeight', imagePath);
const width = Number(dims.match(/pixelWidth: (\d+)/)?.[1]);
const height = Number(dims.match(/pixelHeight: (\d+)/)?.[1]);
if (!width || !height) fail(`Couldn't read that image: ${imagePath}`);
const side = Math.min(width, height);

sips('-s', 'format', 'jpeg', '-s', 'formatOptions', '85',
  '--cropToHeightWidth', String(side), String(side), imagePath, '--out', out);
if (side > SIZE) sips('-Z', String(SIZE), out);

console.log(`✓ Photo saved: ${path.relative(ROOT, out)} (${Math.min(side, SIZE)}x${Math.min(side, SIZE)})`);
if (side < 200) console.warn(`  ⚠ The original is only ${side}px wide, so it may look blurry.`);

// 3. Add or update her LinkedIn.
if (linkedin) {
  const url = linkedin.endsWith('/') ? linkedin : `${linkedin}/`;
  const updated = /linkedin: '[^']*'/.test(entry.line)
    ? entry.line.replace(/linkedin: '[^']*'/, `linkedin: '${url}'`)
    : entry.line.replace(/ \},?$/, (end) => `, linkedin: '${url}'${end}`);
  source = source.replace(entry.line, updated);
  fs.writeFileSync(PAGE, source);
  console.log(`✓ LinkedIn set for ${entry.name}: ${url}`);
}
