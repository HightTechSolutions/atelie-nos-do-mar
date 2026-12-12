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

// Placeholder entries named after her real pieces (photos in materiais/whatsapp,
// still to be curated in issue #5).
export const pieces: Piece[] = [
  {
    slug: 'marrom-charme',
    name: 'Marrom Charme',
    text: 'Marrom de terra, trama fechada e alça firme. Vai com tudo, todo dia.',
    photos: [],
    colors: ['#6b4429', '#a47c5b'],
    material: 'fio de malha',
  },
  {
    slug: 'preto-argola',
    name: 'Preto com Argola',
    text: 'Preta, com argolas prateadas segurando a alça trançada.',
    photos: [],
    colors: ['#1b1713', '#57493f'],
    material: 'fio de malha',
  },
  {
    slug: 'musgo',
    name: 'Musgo',
    text: 'Verde musgo, cor favorita da casa. Leve e com cara de fim de tarde.',
    photos: [],
    colors: ['#5a6b35', '#3e4a22'],
    material: 'crochê',
  },
  {
    slug: 'moranguete',
    name: 'Moranguete',
    text: 'Vermelho e rosa trançados, a mais doce do ateliê.',
    photos: [],
    colors: ['#c2123f', '#f2a7b8'],
    material: 'fio de malha',
  },
];
