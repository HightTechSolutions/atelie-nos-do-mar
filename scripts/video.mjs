// Turns a raw phone video (e.g. 8K HEVC from materiais/) into a web-friendly
// vertical clip plus a poster frame, ready to reference from src/data/pieces.ts.
//
//   npm run video -- <input.mp4> <name> [--start 2] [--duration 12] [--poster 1.5]
//
// Writes:
//   public/videos/<name>.mp4             H.264, 720x1280 (9:16), no audio, fast start
//   src/assets/pieces/<name>-poster.jpg  frame used as the poster (optimized by Astro)
//
// Uses the ffmpeg binary from the `ffmpeg-static` dev dependency, so it works the
// same on Windows, macOS and Linux with nothing else installed.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import ffmpeg from 'ffmpeg-static';

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    start: { type: 'string', default: '0' },
    duration: { type: 'string' },
    poster: { type: 'string', default: '1' },
  },
});

const [input, name] = positionals;
if (!input || !name || !/^[a-z0-9-]+$/.test(name)) {
  console.error('Usage: npm run video -- <input.mp4> <name> [--start s] [--duration s] [--poster s]');
  console.error('<name>: lowercase, digits and dashes only, e.g. preto-argola');
  process.exit(1);
}
if (!existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}

const root = resolve(import.meta.dirname, '..');
const videoOut = resolve(root, 'public/videos', `${name}.mp4`);
const posterOut = resolve(root, 'src/assets/pieces', `${name}-poster.jpg`);
mkdirSync(resolve(root, 'public/videos'), { recursive: true });

// Scale to fill 720x1280 and crop the excess, so any source ends up 9:16.
// ffmpeg applies the phone's rotation metadata on its own.
const fill = 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280';

function run(args) {
  const r = spawnSync(ffmpeg, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

run([
  '-ss', values.start,
  ...(values.duration ? ['-t', values.duration] : []),
  '-i', input,
  '-vf', `${fill},fps=30`,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '27',
  '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-an', '-movflags', '+faststart',
  videoOut,
]);

// Poster from the clip we just made, so it matches its first moments.
run(['-ss', values.poster, '-i', videoOut, '-frames:v', '1', '-q:v', '3', posterOut]);

const mb = (statSync(videoOut).size / 1024 / 1024).toFixed(1);
console.log(`✓ public/videos/${name}.mp4 (${mb} MB)`);
console.log(`✓ src/assets/pieces/${name}-poster.jpg`);
console.log(`In src/data/pieces.ts: video: '${name}.mp4', poster: '${name}-poster.jpg'`);
