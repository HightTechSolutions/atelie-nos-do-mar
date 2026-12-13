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
  /** Optional measurements in cm, shown as "25 × 18 cm · alça 110 cm". */
  size?: PieceSize;
  /** Optional: what fits inside, short ("celular, carteira e chaves"). */
  fits?: string;
}

export interface PieceSize {
  /** Width in cm. */
  width: number;
  /** Height in cm (without the strap). */
  height: number;
  /** Depth of the base in cm, when it has one. */
  depth?: number;
  /** Strap: a length ("110 cm") or a note ("regulável até 120 cm"). */
  strap?: string;
}

/** "25 × 18 × 6 cm · alça 110 cm" */
export function sizeLabel(size: PieceSize): string {
  const dims = [size.width, size.height, size.depth].filter((n) => n != null).join(' × ');
  return size.strap ? `${dims} cm · alça ${size.strap}` : `${dims} cm`;
}

// Her real pieces (originals she sent, curated from materiais/ in issue #5).
// Names approved by Rafa and Sarah (12/12), sea themed; only Moranguete is hers
// from the start. Slugs and file names keep the old working names on purpose.
export const pieces: Piece[] = [
  {
    slug: 'flores',
    name: 'Alga',
    text: 'Verde musgo com flores de crochê verdes e uma laranja. Um jardim pra levar no ombro.',
    photos: ['flores-1.jpg', 'flores-3.jpg'],
    colors: ['#5a6b35', '#d0611c'],
    material: 'fio de malha',
    size: { width: 26, height: 17, depth: 6, strap: '60 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira e chaves', // TODO medidas reais (fictício)
  },
  {
    slug: 'marrom-charme',
    name: 'Castanha',
    text: 'Marrom de terra e trama fechada. A alça é totalmente regulável: no ombro, transversal ou curtinha.',
    photos: ['marrom-charme-2.jpg', 'marrom-charme-3.jpg', 'marrom-charme-1.jpg'],
    colors: ['#4a2e1f'],
    material: 'fio de malha',
    size: { width: 30, height: 18, depth: 7, strap: 'regulável até 120 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira, garrafinha e óculos', // TODO medidas reais (fictício)
  },
  {
    slug: 'moranguete',
    name: 'Moranguete',
    text: 'Dois tons de rosa mesclados, alça trançada. A mais doce do ateliê.',
    photos: ['moranguete-1.jpg', 'moranguete-2.jpg', 'moranguete-3.jpg'],
    colors: ['#e0245e', '#f2a7b8'],
    material: 'fio de malha',
    size: { width: 24, height: 16, depth: 5, strap: '60 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira e chaves', // TODO medidas reais (fictício)
  },
  {
    slug: 'preto-argola',
    name: 'Âncora',
    text: 'Preta, com argolas prateadas segurando a alça. Básica do jeito certo.',
    photos: ['preto-argola-2.jpg', 'preto-argola-4.jpg'],
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
    size: { width: 28, height: 18, depth: 6, strap: '115 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira, garrafinha e chaves', // TODO medidas reais (fictício)
  },
  {
    slug: 'cereja',
    name: 'Cerejinha',
    text: 'Rosa cereja, alça fininha e franjinhas nas pontas.',
    photos: ['cereja-1.jpg', 'cereja-2.jpg'],
    colors: ['#d81b4f', '#9a9a9a'],
    material: 'fio de malha',
    size: { width: 22, height: 14, strap: '110 cm' }, // TODO medidas reais (fictício)
    fits: 'celular e cartões', // TODO medidas reais (fictício)
  },
  {
    slug: 'tangerina',
    name: 'Pôr do Sol',
    text: 'Laranja quentinho, alça trançada. Uma das primeiras, e ainda das favoritas.',
    photos: ['tangerina-2.jpg', 'tangerina-3.jpg', 'tangerina-4.jpg'],
    colors: ['#c8692c', '#d0611c'],
    material: 'fio de malha',
    size: { width: 30, height: 15, depth: 5, strap: '55 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira e óculos', // TODO medidas reais (fictício)
  },
  // New pieces from 13/12 (WhatsApp photos, before the studio background treatment).
  {
    slug: 'mangue',
    name: 'Mangue', // nome provisório (Maré fica para a azul que ela planeja)
    text: 'Verde e bege mesclados, nas cores do mangue. Transversal, pra levar o essencial de mãos livres.',
    photos: ['mangue-1.jpg', 'mangue-2.jpg', 'mangue-3.jpg', 'mangue-4.jpg'],
    colors: ['#5a6b35', '#d8cbb3'],
    material: 'fio de malha',
    size: { width: 16, height: 22, strap: '130 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, cartões e chaves', // TODO medidas reais (fictício)
  },
  {
    slug: 'vela',
    name: 'Vela', // nome provisório
    text: 'Preta, com o recorte em V de uma vela ao vento e argolas prateadas na alça.',
    photos: ['vela-1.jpg', 'vela-2.jpg', 'vela-3.jpg'],
    // The 'preto-argola' video always showed this V-cut bag, not Âncora (fixed 13/12).
    video: 'preto-argola.mp4',
    poster: 'preto-argola-poster.jpg',
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
    size: { width: 28, height: 26, strap: '60 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira, garrafinha e um casaquinho', // TODO medidas reais (fictício)
  },
  {
    slug: 'corrente',
    name: 'Corrente', // nome provisório
    text: 'Preta, com alça larga de crochê costurada de argolas prateadas, feito os elos de uma corrente.',
    photos: ['corrente-1.jpg', 'corrente-2.jpg', 'corrente-3.jpg', 'corrente-4.jpg'],
    colors: ['#1b1713', '#c0c0c0'],
    material: 'fio de malha',
    size: { width: 27, height: 18, depth: 6, strap: '50 cm' }, // TODO medidas reais (fictício)
    fits: 'celular, carteira e garrafinha', // TODO medidas reais (fictício)
  },
];
