// Renders scripts/og/card.html to public/og.jpg (1200x630) with a local
// Chrome/Edge in headless mode, and public/apple-touch-icon.png from the favicon.
// Run with `npm run og` after changing the card.
// Set CHROME_PATH if the browser is not found.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { fileURLToPath, pathToFileURL } from 'node:url';

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('Chrome/Chromium not found. Set CHROME_PATH.');
  process.exit(1);
}

const card = pathToFileURL(fileURLToPath(new URL('./card.html', import.meta.url))).href;
const out = fileURLToPath(new URL('../../public/og.jpg', import.meta.url));
// Chrome only writes PNG; WhatsApp skips previews over ~300 KB, so re-encode as JPEG.
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const png = join(tmp, 'og.png');

execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--allow-file-access-from-files',
  '--force-device-scale-factor=1',
  '--virtual-time-budget=3000',
  '--window-size=1200,630',
  `--screenshot=${png}`,
  card,
], { stdio: 'inherit' });

await sharp(png).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
rmSync(tmp, { recursive: true, force: true });

// iOS home-screen icon: the favicon on the paper color (iOS ignores transparency).
const icon = fileURLToPath(new URL('../../public/apple-touch-icon.png', import.meta.url));
const favicon = fileURLToPath(new URL('../../public/favicon.svg', import.meta.url));
const mark = await sharp(favicon, { density: 300 }).resize(148, 148).toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 3, background: '#f7f3ec' } })
  .composite([{ input: mark, gravity: 'center' }])
  .png()
  .toFile(icon);
console.log(`wrote ${icon}`);

console.log(`wrote ${out}`);
