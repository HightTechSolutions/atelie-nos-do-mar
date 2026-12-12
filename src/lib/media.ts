import type { ImageMetadata } from 'astro';

// Every image in src/assets/pieces/, keyed by file name, so the data file
// only needs the name. Astro optimizes them at build time.
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/pieces/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}',
  { eager: true },
);

const byName = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

export function pieceImage(name: string): ImageMetadata | undefined {
  const image = byName.get(name);
  if (!image && import.meta.env.DEV) {
    console.warn(`[pieces] photo not found in src/assets/pieces/: ${name}`);
  }
  return image;
}
