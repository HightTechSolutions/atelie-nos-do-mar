// The pieces shown in the gallery. To add one:
// 1. drop the photo(s) in src/assets/pieces/ (jpg, png, webp or avif; convert iPhone HEIC to jpg)
// 2. add an entry below with the file names in `photos`
// 3. optional video: `npm run video -- materiais/originais/videos/<file>.mp4 <slug>` and
//    copy the `video` and `poster` lines it prints into the entry
// Clicking a piece opens the lightbox with all its photos and the video.
// A piece with no photo yet shows an illustrated placeholder in its colors.

export interface Piece {
  /** Unique, lowercase, no spaces: used in URLs and keys. */
  slug: string;
  name: string;
  /** One or two short, warm lines. */
  text: string;
  /** File names inside src/assets/pieces/. The first one is the cover; the last one is a close-up of the details (Rafa, 13/12). */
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
  /** Optional: shows the orange "preço especial" seal on the card and in the lightbox.
   *  For the simpler line; Sarah picks which bags (issue #33). No price on the site. */
  special?: boolean;
  /** Optional: made and waiting for an owner, shows the green "pronta entrega" tag on the
   *  card, the lightbox and the piece page. Take it off when the bag is sold. */
  ready?: boolean;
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
/**
 * The piece's own page, from its display name: "Pôr do Sol" -> "por-do-sol".
 * (The `slug` keeps the old working names for files; the URL follows the name people see.)
 * Renaming a piece changes its URL, so links shared before stop working.
 */
export function pageSlug(piece: Pick<Piece, 'name'>): string {
  return piece.name.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function sizeLabel(size: PieceSize): string {
  const dims = [size.width, size.height, size.depth].filter((n) => n != null).join(' × ');
  return size.strap ? `${dims} cm · alça ${size.strap}` : `${dims} cm`;
}

// Her real pieces (originals she sent, curated from materiais/ in issue #5).
// Names approved by Rafa and Sarah (12/12), sea themed; only Moranguete is hers
// from the start. Slugs and file names keep the old working names on purpose.
const all: Piece[] = [
  // Coqueiro and Mini Bag Preta: Sarah's "pronta entrega" post (18/12), with the measures
  // she gave (also for Castanha, Pôr do Sol and Vela). Single phone photos, white balance
  // matched to the studio beige (no cutout: the rembg venv is gone).
  // Ready to ship on 19/12: Coqueiro, Mini Bag Preta, Alga, Vela. Castanha and Pôr do Sol
  // were reserved, so no tag.
  {
    slug: 'coqueiro',
    name: 'Coqueiro',
    text: 'Bege como areia, com alça de tiras e miçangas de madeira nas pontas. A alça ajusta no comprimento que você quiser.',
    photos: ['coqueiro-1.jpg', 'coqueiro-2.jpg'],
    colors: ['#cfc3b3', '#8a4b22'],
    material: 'fio de malha',
    size: { width: 24, height: 14, strap: 'ajustável' },
    ready: true,
  },
  {
    slug: 'mini-preta',
    name: 'Mini Bag Preta',
    text: 'Pequena e pretinha, pra levar só o essencial. Combina com tudo.',
    photos: ['mini-preta-1.jpg'],
    colors: ['#1b1713'],
    material: 'fio de malha',
    size: { width: 20, height: 12 },
    ready: true,
  },
  {
    slug: 'flores',
    name: 'Alga',
    text: 'Verde musgo com flores de crochê verdes e uma laranja. Um jardim pra levar no ombro.',
    photos: ['flores-4.jpg', 'flores-1.jpg', 'flores-3.jpg', 'flores-6.jpg'],
    colors: ['#5a6b35', '#d0611c'],
    material: 'fio de malha',
    ready: true,
  },
  {
    slug: 'vela',
    name: 'Vela', // nome provisório
    text: 'Preta, com o recorte em V de uma vela ao vento e argolas prateadas na alça.',
    photos: ['vela-2.jpg', 'vela-3.jpg', 'vela-1.jpg', 'vela-4.jpg'],
    // Videos are off the site for now (Rafa, 13/12). The V-cut video is public/videos/preto-argola.mp4.
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
    size: { width: 26, height: 15 },
    ready: true,
  },
  {
    slug: 'moranguete',
    name: 'Moranguete',
    text: 'Dois tons de rosa mesclados, alça trançada. A mais doce do ateliê.',
    photos: ['moranguete-1.jpg', 'moranguete-4.jpg', 'moranguete-2.jpg', 'moranguete-3.jpg'],
    colors: ['#e0245e', '#f2a7b8'],
    material: 'fio de malha',
  },
  {
    slug: 'marrom-charme',
    name: 'Castanha',
    text: 'Marrom de terra e trama fechada. A alça é totalmente regulável: no ombro, transversal ou curtinha.',
    photos: ['marrom-charme-2.jpg', 'marrom-charme-3.jpg', 'marrom-charme-1.jpg', 'marrom-charme-4.jpg'],
    colors: ['#4a2e1f'],
    material: 'fio de malha',
    size: { width: 25, height: 13, strap: 'regulável' },
  },
  {
    slug: 'corrente',
    name: 'Corrente', // nome provisório
    text: 'Preta, com alça larga de crochê costurada de argolas prateadas, feito os elos de uma corrente.',
    photos: ['corrente-1.jpg', 'corrente-3.jpg', 'corrente-4.jpg', 'corrente-5.jpg'],
    colors: ['#1b1713', '#c0c0c0'],
    material: 'fio de malha',
  },
  {
    slug: 'tangerina',
    name: 'Pôr do Sol',
    text: 'Laranja quentinho, alça trançada. Uma das primeiras, e ainda das favoritas.',
    photos: ['tangerina-2.jpg', 'tangerina-3.jpg', 'tangerina-4.jpg'],
    colors: ['#c8692c', '#d0611c'],
    material: 'fio de malha',
    size: { width: 29, height: 14 },
  },
  {
    slug: 'preto-argola',
    name: 'Âncora',
    text: 'Preta, com argolas prateadas segurando a alça. Básica do jeito certo.',
    photos: ['preto-argola-2.jpg', 'preto-argola-4.jpg'],
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
  },
  {
    slug: 'cereja',
    name: 'Cerejinha',
    text: 'Rosa cereja, alça fininha e franjinhas nas pontas.',
    photos: ['cereja-1.jpg', 'cereja-3.jpg', 'cereja-2.jpg'],
    colors: ['#d81b4f', '#9a9a9a'],
    material: 'fio de malha',
  },
  // New pieces from 13/12 (WhatsApp photos, before the studio background treatment).
  {
    slug: 'mangue',
    name: 'Mangue', // nome provisório (Maré fica para a azul que ela planeja)
    text: 'Verde e bege mesclados, nas cores do mangue. Transversal, pra levar o essencial de mãos livres.',
    photos: ['mangue-1.jpg', 'mangue-2.jpg', 'mangue-3.jpg', 'mangue-4.jpg', 'mangue-5.jpg'],
    colors: ['#5a6b35', '#d8cbb3'],
    material: 'fio de malha',
  },
];

/** Gallery order: ready-to-ship pieces first, the rest keep the order above (Rafa, 19/12:
 *  after the ready ones, Moranguete, Castanha, Corrente, Pôr do Sol, then the others)
 *  (a piece that loses `ready` goes back to its place by itself). */
export const pieces: Piece[] = [...all].sort((a, b) => Number(Boolean(b.ready)) - Number(Boolean(a.ready)));

/** The material tag only tells pieces apart when they differ: while every bag is
 *  "fio de malha" the tag is hidden on the cards and in the lightbox (it still goes in
 *  the page title and description, which is what Google reads). */
export const showMaterialTag = new Set(pieces.map((p) => p.material)).size > 1;
