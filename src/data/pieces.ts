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

// Her real pieces (originals she sent, curated from materiais/ in issue #5).
// Names come from how she calls them; "Vermelha" and "Caramelo" are provisional.
export const pieces: Piece[] = [
  {
    slug: 'flores',
    name: 'Flores',
    text: 'Verde musgo com flores de crochê e um miolo laranja. Um jardim pra levar no ombro.',
    photos: ['flores-1.jpg', 'flores-2.jpg', 'flores-3.jpg'],
    colors: ['#5a6b35', '#d0611c'],
    material: 'fio de malha',
  },
  {
    slug: 'marrom-charme',
    name: 'Marrom Charme',
    text: 'Marrom de terra, trama fechada e alças de tiras soltas. Vai com tudo, todo dia.',
    photos: ['marrom-charme-1.jpg', 'marrom-charme-2.jpg'],
    colors: ['#4a2e1f', '#c8662a'],
    material: 'fio de malha',
  },
  {
    slug: 'moranguete',
    name: 'Moranguete',
    text: 'Vermelho e rosa mesclados, alça trançada. A mais doce do ateliê.',
    photos: ['moranguete-1.jpg', 'moranguete-2.jpg', 'moranguete-3.jpg'],
    colors: ['#c2123f', '#f2a7b8'],
    material: 'fio de malha',
  },
  {
    slug: 'preto-argola',
    name: 'Preto com Argola',
    text: 'Preta, com argolas prateadas segurando a alça. Básica do jeito certo.',
    photos: ['preto-argola-1.jpg', 'preto-argola-2.jpg', 'preto-argola-3.jpg'],
    colors: ['#1b1713', '#9a9a9a'],
    material: 'fio de malha',
  },
  {
    slug: 'vermelha',
    name: 'Vermelha',
    text: 'Vermelho vivo, alça fininha e franjinhas nas pontas.',
    photos: ['vermelha-1.jpg', 'vermelha-2.jpg'],
    colors: ['#b3122f', '#e04a5f'],
    material: 'fio de malha',
  },
  {
    slug: 'caramelo',
    name: 'Caramelo',
    text: 'Cor de caramelo, alça trançada. Uma das primeiras, e ainda das favoritas.',
    photos: ['caramelo-1.jpg'],
    colors: ['#b5652b', '#7a3f1a'],
    material: 'fio de malha',
  },
];
