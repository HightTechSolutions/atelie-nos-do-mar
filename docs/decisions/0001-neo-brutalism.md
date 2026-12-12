# 0001. Handmade neo-brutalism in Sarah's colors

Date: 12/12/2026. Decided by Rafa.

## Context
The first direction was editorial and soft (Fraunces serif, beige, pink and raspberry from her first two posts). Rafa brought a neo-brutalism reference (`materiais/referencias/neobrutalismo-a.webp`) and Sarah's favorite colors: moss green and brown first, then darker orange, black and white.

## Decision
- Neo-brutalist structure: heavy grotesque titles (Archivo Black), 3px black outlines, solid offset shadows, bento cards, stickers and pill tags.
- Handmade content inside it: her real photos, Caveat handwriting, the "thread" line.
- Palette: moss + brown lead, dark orange (#D0611C) accent, black and warm white base; pink/raspberry only as details.

## Consequences
- Fraunces removed; `@fontsource/archivo-black` added.
- Tokens `--stroke`, `--shadow`, `.card` and `.btn` in `src/styles/global.css` carry the style; components should reuse them instead of new borders/shadows.
- Logo concepts follow the same language (`docs/brand/logo-concepts.html`).
