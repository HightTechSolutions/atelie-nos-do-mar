// The orange "preço especial" starburst (issue #33): one shape for the card
// (Astro) and the lightbox (React). Turned on per piece with `special: true`.

export const SPECIAL_LABEL = 'preço especial';

/** Green tag for bags made and ready to ship (`ready: true`). */
export const READY_LABEL = 'pronta entrega';

/** Points of a 16-point star in a 100x100 box, for an SVG <polygon>. */
export const SPECIAL_STAR = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 41 : 49;
  const a = (Math.PI * i) / 16 - Math.PI / 2;
  return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
}).join(' ');
