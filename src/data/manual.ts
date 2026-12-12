// Copy and photos of the recording manual (/manual). Edit here, not in the page.
// Facts come from docs/specs/001-manual-gravacao/spec.md. Photos: curated,
// resized copies of hers in src/assets/manual/ (raw files stay in materiais/).
import cantinho from '../assets/manual/cantinho.jpg';
import bolsaVermelha from '../assets/manual/bolsa-vermelha.jpg';
import flores from '../assets/manual/flores.jpg';
import moranguete from '../assets/manual/moranguete.jpg';
import moranguetedetalhe from '../assets/manual/moranguete-detalhe.jpg';
import pretaVertical from '../assets/manual/preta-vertical.jpg';
import pontoClose from '../assets/manual/ponto-close.jpg';
import emProducao from '../assets/manual/em-producao.jpg';
import marromCharme from '../assets/manual/marrom-charme.jpg';
import macrame from '../assets/manual/macrame.jpg';
import praia from '../assets/manual/praia.jpg';

export const manual = {
  title: 'Manual de gravação',

  cover: {
    eyebrow: 'pro seu kit novo',
    heading: 'Pra gravar os seus nós',
    hint: 'rola que eu te mostro',
    photo: cantinho,
  },

  setup: {
    title: 'O cantinho, visto de cima',
    stickers: ['garrafa d’água de contrapeso', 'a luz funciona no carregador'],
  },

  /** One tip per slide: a title, one line and a handwritten sticker. */
  tips: [
    { title: 'Luz de lado', text: 'Uns 45°, longe da mão do gancho.', sticker: 'a sombra some', photo: flores },
    { title: 'Teto apagado', text: 'VL49 no branco, uns 4500 K.', sticker: 'o rosa agradece', photo: moranguete },
    { title: 'Fundo bege', text: 'No branco puro, o vermelho vira mancha.', sticker: 'ou cinza clarinho', photo: bolsaVermelha },
    { title: 'Segura e trava', text: 'Dedo na tela até “Bloqueio AE/AF”.', sticker: 'imagem firme', photo: moranguetedetalhe },
    { title: 'Em pé, 1x', text: 'Câmera do celular, 4K 30, vertical.', sticker: 'respiro em cima e embaixo', photo: pretaVertical },
  ],

  ideas: {
    title: 'Ideias pra gravar',
    items: [
      { label: 'Close no ponto', photo: pontoClose },
      { label: 'O processo acelerado', photo: emProducao },
      { label: 'A bolsa pronta girando', photo: marromCharme },
      { label: 'Antes e depois', photo: macrame },
    ],
  },

  surprise: {
    teaser: 'e tem mais uma coisa…',
    text: 'Fiz um site só pro ateliê. Ele é seu.',
    cta: 'Abrir o site',
    href: '/',
    photo: praia,
  },
} as const;
