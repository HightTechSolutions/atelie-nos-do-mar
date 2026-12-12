// The pieces shown in the gallery. To add one:
// 1. drop the photo(s) in src/assets/pieces/ (jpg, png, webp or avif; convert iPhone HEIC to jpg)
// 2. add an entry below with the file names in `photos`
// A piece with no photo yet shows an illustrated placeholder in its colors.

export interface Piece {
  /** Unique, lowercase, no spaces: used in URLs and keys. */
  slug: string;
  name: string;
  /** One or two short, warm lines. */
  text: string;
  /** File names inside src/assets/pieces/. The first one is the cover. */
  photos: string[];
  /** Optional vertical video (9:16) inside public/videos/, e.g. 'bolsa-rosa.mp4'. */
  video?: string;
  /** Yarn colors, used for the placeholder and the color dots. */
  colors: string[];
  /** e.g. 'fio de malha', 'crochê'. */
  material: string;
}

export const pieces: Piece[] = [
  {
    slug: 'bolsa-framboesa',
    name: 'Bolsa Framboesa',
    text: 'Fio de malha vermelho, alça curta e trama fechada. Vai do café ao fim de tarde.',
    photos: [],
    colors: ['#c2123f', '#8f0d2e'],
    material: 'fio de malha',
  },
  {
    slug: 'alca-mare-rosa',
    name: 'Alça Maré Rosa',
    text: 'Alça trançada em tons de rosa, para trocar a cara da bolsa que você já tem.',
    photos: [],
    colors: ['#f2a7b8', '#f8d3d9'],
    material: 'crochê',
  },
  {
    slug: 'bolsa-por-do-sol',
    name: 'Bolsa Pôr do Sol',
    text: 'Laranja quente com detalhes em rosa. Cabe o essencial e mais um pouco.',
    photos: [],
    colors: ['#f7941d', '#f2a7b8'],
    material: 'fio de malha',
  },
  {
    slug: 'bolsa-areia',
    name: 'Bolsa Areia',
    text: 'Bege clarinho, alça longa. Combina com tudo, principalmente com o mar.',
    photos: [],
    colors: ['#e3cdb3', '#c9ad8c'],
    material: 'crochê',
  },
];
