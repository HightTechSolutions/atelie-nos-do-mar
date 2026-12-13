// Copy and photos of the one-page site (/). Edit here, not in the page.
// Written in Sarah's voice (first person), warm and short.
// Photos: curated copies of her originals in src/assets/home/.
// Pieces live in pieces.ts.
import praia from '../assets/home/praia.jpg';
import pontoClose from '../assets/home/detalhe-argola.jpg';
import emProducao from '../assets/home/em-producao.jpg';
import mesa from '../assets/home/mesa.jpg';
import sarah from '../assets/home/sarah.jpg';

export const home = {
  nav: [
    { label: 'Peças', href: '#pecas' },
    { label: 'Processo', href: '#processo' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Encomendas', href: '#encomendas' },
  ],

  hero: {
    eyebrow: 'crochê e fio de malha',
    heading: 'Bolsas feitas à mão, nó por nó.',
    text: 'Cada peça nasce aqui no ateliê, no meu tempo e nas cores que você escolher.',
    secondary: { label: 'Ver as peças', href: '#pecas' },
    sticker: 'sob encomenda',
    note: 'cada uma é única',
    photo: praia,
    photoAlt: 'Bolsa verde de crochê na areia da praia',
  },

  marquee: ['crochê', 'fio de malha', 'feito à mão', 'sob encomenda', 'nas suas cores'],

  pieces: {
    eyebrow: 'do ateliê',
    title: 'As peças',
    note: 'gostou de uma? faço na sua cor',
    sizeGuide: {
      title: 'Como escolher o tamanho',
      items: [
        { label: 'Pro dia a dia leve', text: 'celular, cartões e chaves: as menores dão conta' },
        { label: 'Com garrafinha', text: 'uma de 500 ml em pé pede 18 cm de altura ou mais' },
        { label: 'Com carteira', text: 'carteira de bolso cabe a partir de uns 22 cm de largura' },
      ],
      cta: 'Ficou na dúvida? Me chama na DM que eu mando as medidas certinhas.',
    },
  },

  process: {
    eyebrow: 'como nasce',
    title: 'O processo',
    steps: [
      { title: 'Escolher as cores', text: 'A gente conversa e separa os fios: musgo, marrom, o que combinar com você.', photo: mesa, alt: 'Mesa de trabalho com fios, agulhas de crochê coloridas e contas de madeira' },
      { title: 'Nó por nó', text: 'Agulha, fio e paciência. Uma bolsa leva alguns dias de trama.', photo: emProducao, alt: 'Bolsa preta de crochê ainda em produção' },
      { title: 'No detalhe', text: 'Ponto firme, acabamento caprichado e alça que aguenta o dia a dia.', photo: pontoClose, alt: 'Close na trama preta de crochê, com a argola prateada e o começo da alça' },
    ],
  },

  about: {
    eyebrow: 'quem faz',
    title: 'Oi, eu sou a Sarah',
    paragraphs: [
      'Comecei no macramê, dando nós em painéis e cordas. Aos poucos fui mergulhando no crochê e me encontrei nas bolsas.',
      'Hoje eu brinco com cores, texturas e recortes, sempre com o mar por perto. O nome diz tudo: nós, de nó, e nós, de a gente.',
    ],
    path: ['macramê', 'crochê', 'bolsas'],
    photo: sarah,
    photoAlt: 'Sarah segurando uma bolsa verde de crochê na frente do rosto',
    caption: 'eu e uma das primeiras',
  },

  order: {
    eyebrow: 'encomendas',
    title: 'Quer uma só sua?',
    steps: [
      'Me chama na DM do Instagram.',
      'A gente escolhe modelo, cores e tamanho.',
      'Eu faço nó por nó e te aviso quando ficar pronta.',
    ],
    cta: 'Encomende pela DM',
    profile: 'Ver o Instagram',
  },

  footer: 'feito à mão, com carinho',
} as const;
