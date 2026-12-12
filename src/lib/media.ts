import type { ImageMetadata } from 'astro';

// Every image in src/assets/pieces/, keyed by file name, so the data file
// only needs the name. Astro optimizes them at build time.
// iPhone HEIC photos must be converted to jpg first (browsers don't show HEIC).
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/pieces/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF,Jpg,Jpeg,Png,Webp,Avif}',
  { eager: true },
);

const byName = new Map(
  Object.entries(files).map(([path, mod]) => [path.split('/').pop()!, mod.default]),
);

/** Fails the build on a missing file, so a typo never ships as a placeholder. */
export function pieceImage(name: string): ImageMetadata {
  const image = byName.get(name);
  if (!image) {
    throw new Error(
      `[pieces] photo "${name}" not found in src/assets/pieces/ (check the name and extension; HEIC must be converted to jpg)`,
    );
  }
  return image;
}
