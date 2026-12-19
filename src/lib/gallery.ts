// Builds, at build time, everything the lightbox island needs for each piece:
// optimized AVIF/WebP srcsets for every photo, thumbnails and the video.
// The island only receives plain strings, so no image work happens in the browser.
import { getImage } from 'astro:assets';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { pageSlug, showMaterialTag, sizeLabel, type Piece } from '../data/pieces';
import { pieceImage } from './media';
import { withBase } from './url';

export type Slide =
  | { kind: 'photo'; avif: string; webp: string; src: string; width: number; height: number; thumb: string }
  | { kind: 'video'; src: string; poster: string; thumb: string };

export interface LightboxPiece {
  slug: string;
  name: string;
  text: string;
  /** Empty while every piece is the same material (see showMaterialTag). */
  material?: string;
  /** "25 × 18 cm · alça 110 cm", when the piece has measurements. */
  size?: string;
  fits?: string;
  /** "preço especial" seal (issue #33). */
  special?: boolean;
  /** "pronta entrega" tag. */
  ready?: boolean;
  /** The piece's own page (/pecas/alga/), to open and to share. */
  url: string;
  slides: Slide[];
}

const widths = [480, 800, 1200, 1600];

async function photo(name: string): Promise<Slide> {
  const image = pieceImage(name);
  const [avif, webp, thumb] = await Promise.all([
    getImage({ src: image, widths, format: 'avif' }),
    getImage({ src: image, widths, format: 'webp' }),
    getImage({ src: image, width: 160, format: 'webp' }),
  ]);
  return {
    kind: 'photo',
    avif: avif.srcSet.attribute,
    webp: webp.srcSet.attribute,
    src: webp.src,
    width: image.width,
    height: image.height,
    thumb: thumb.src,
  };
}

/** Fails the build on a missing video, like pieceImage does for photos. */
async function video(piece: Piece): Promise<Slide> {
  const file = piece.video!;
  if (!existsSync(join(process.cwd(), 'public/videos', file))) {
    throw new Error(`[pieces] video "${file}" not found in public/videos/ (make it with: npm run video)`);
  }
  // No poster given: the cover photo stands in.
  const stillName = piece.poster ?? piece.photos[0];
  if (!stillName) {
    throw new Error(`[pieces] "${piece.slug}" has a video but no photo or poster (npm run video makes the poster)`);
  }
  const still = pieceImage(stillName);
  const [poster, thumb] = await Promise.all([
    getImage({ src: still, width: 720, format: 'webp' }),
    getImage({ src: still, width: 160, format: 'webp' }),
  ]);
  return { kind: 'video', src: withBase(`videos/${file}`), poster: poster.src, thumb: thumb.src };
}

/** Pieces with at least one photo or a video; the rest have nothing to show yet. */
export async function lightboxPieces(pieces: readonly Piece[]): Promise<LightboxPiece[]> {
  const out = await Promise.all(
    pieces.map(async (piece) => ({
      slug: piece.slug,
      name: piece.name,
      text: piece.text,
      material: showMaterialTag ? piece.material : undefined,
      size: piece.size && sizeLabel(piece.size),
      fits: piece.fits,
      special: piece.special,
      ready: piece.ready,
      url: withBase(`pecas/${pageSlug(piece)}/`),
      slides: [
        ...(await Promise.all(piece.photos.map(photo))),
        ...(piece.video ? [await video(piece)] : []),
      ],
    })),
  );
  return out.filter((p) => p.slides.length > 0);
}
