// The pieces shown in the gallery. To add one:
// 1. drop the photo(s) in src/assets/pieces/ (jpg, png, webp or avif; convert iPhone HEIC to jpg)
// 2. add an entry below with the file names in `photos`
// 3. optional video: `npm run video -- materiais/videos/<file>.mp4 <slug>` and
//    copy the `video` and `poster` lines it prints into the entry
// Clicking a piece opens the lightbox with all its photos and the video.
// A piece with no photo yet shows an illustrated placeholder in its colors.

export interface Piece {
  /** Unique, lowercase, no spaces: used in URLs and keys. */
  slug: string;
  name: string;
  /** One or two short, warm lines. */
  text: string;
  /** File names inside src/assets/pieces/. The first one is the cover. */
  photos: string[];
  /** Optional vertical video (9:16) inside public/videos/, made with `npm run video`. */
  video?: string;
  /** Poster frame for the video, inside src/assets/pieces/ (also made by `npm run video`). */
  poster?: string;
  /** Yarn colors, used for the placeholder and the color dots. */
  colors: string[];
  /** e.g. 'fio de malha', 'crochê'. */
  material: string;
}

// Her real pieces (originals she sent, curated from materiais/ in issue #5).
// Names approved by Rafa and Sarah (12/12), sea themed; only Moranguete is hers
// from the start. Slugs and file names keep the old working names on purpose.
export const pieces: Piece[] = [
  {
    slug: 'flores',
    name: 'Alga',
    text: 'Verde musgo com flores de crochê e um miolo laranja. Um jardim pra levar no ombro.',
    photos: ['flores-1.jpg', 'flores-3.jpg'],
    colors: ['#5a6b35', '#d0611c'],
    material: 'fio de malha',
  },
  {
    slug: 'marrom-charme',
    name: 'Castanha',
    text: 'Marrom de terra, trama fechada e alças de tiras soltas. Vai com tudo, todo dia.',
    photos: ['marrom-charme-1.jpg', 'marrom-charme-2.jpg'],
    colors: ['#4a2e1f', '#c8662a'],
    material: 'fio de malha',
  },
  {
    slug: 'moranguete',
    name: 'Moranguete',
    text: 'Dois tons de rosa mesclados, alça trançada. A mais doce do ateliê.',
    photos: ['moranguete-1.jpg', 'moranguete-2.jpg', 'moranguete-3.jpg'],
    colors: ['#e0245e', '#f2a7b8'],
    material: 'fio de malha',
  },
  {
    slug: 'preto-argola',
    name: 'Âncora',
    text: 'Preta, com argolas prateadas segurando a alça. Básica do jeito certo.',
    photos: ['preto-argola-1.jpg', 'preto-argola-2.jpg', 'preto-argola-3.jpg'],
    video: 'preto-argola.mp4',
    poster: 'preto-argola-poster.jpg',
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
  },
  {
    slug: 'cereja',
    name: 'Coral',
    text: 'Rosa cereja, alça fininha e franjinhas nas pontas.',
    photos: ['cereja-1.jpg', 'cereja-2.jpg'],
    colors: ['#d81b4f', '#9a9a9a'],
    material: 'fio de malha',
  },
  {
    slug: 'tangerina',
    name: 'Pôr do Sol',
    text: 'Laranja quentinho, alça trançada. Uma das primeiras, e ainda das favoritas.',
    photos: ['tangerina-1.jpg'],
    colors: ['#c8692c', '#d0611c'],
    material: 'fio de malha',
  },
];
