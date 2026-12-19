# Ateliê Nós do Mar

Team rules come from the `hightech` plugin (harness repo). This file holds only what is specific to this project: keep it short, it is read in every session. Talk to Rafa in Portuguese; site copy is in Portuguese (Brazilian audience).

## What this is
A gift from Rafa to his girlfriend, Sarah Fernandes, who runs the crochet atelier **Ateliê Nós do Mar** (https://www.instagram.com/atelienosdomar/). Two deliverables:
1. A **showcase website**: simple, modern, chic, "designer" level, in the style of her Instagram, to promote her work. Rafa will host it on the web. She will keep updating it with Rafa through Claude (new photos, videos, pieces), so adding content must be trivial.
2. The recording manual for her filming kit is **not** part of this repo: it is a PDF Rafa keeps outside (decided 12/12). The site must stay secret until she gets it.

It is a project in the HighTech workspace, not a harness plugin.

## Status (12/12/2026)
- Live: https://atelienosdomar.pages.dev (Cloudflare Pages since 16/12, same setup as car-copilot; `docs/deploy.md`). Auto deploy waits for a valid `CLOUDFLARE_API_TOKEN` secret; until then deploy from a PC with `npx wrangler pages deploy dist --project-name=atelienosdomar --branch=main`. Old GitHub Pages address only redirects to the new one (#37, `docs/deploy.md`). Issues #1 to #8 on the org board.
- Done: #1 skeleton (PR #9), logo concepts (PR #10), final logo (PR #12), one-page site with animations (#2, PR #14), real photos for 6 pieces, process and about (#5, PR #16), sea-themed piece names approved by Rafa: Alga, Castanha, Moranguete, Âncora, Cerejinha (was Coral, 13/12), Pôr do Sol (PRs #18, #19; slugs keep the old names). Now 9 pieces with Mangue, Vela, Corrente (PR #31). "About" copy approved.
- Look: handmade neo-brutalism in Sarah's colors (ADR 0001). Logo = moss starburst + her signature (`src/assets/brand/`, `Logo.astro`).
- `materiais/` (git-ignored, local only): `originais/` (as she sent, never edit), `site/` (copy of what is on the site, by piece), `posts/` (Instagram/WhatsApp art: `perfil`, `molde-pronta-entrega`, `indique-e-ganhe`, each with its html + render script + `out/`), `enviados-sarah/`, `ferramentas/` (photo treatment, reels), `referencias/`.
- Done: #4 gallery with lightbox, swipe and video (PR #17, follow-ups #20), #6 performance/a11y/sharing (PR #22, Lighthouse mobile 95/100/100/100), #7 GitHub Pages (PR #21). Sent to Sarah for feedback (12/12). Next: her feedback; #8 (domain) and Cloudflare later.
- 13/12: 9 pieces (new: Mangue, Vela, Corrente, names provisional), studio-beige photo treatment (#29, tool in `materiais/ferramentas/tratamento-fotos/treat2.py`, run alone: 8 GB machine), size guide popover, process detail photo. Pending: Sarah's photo review, real measures, "preço especial" tag, metal tag (#30).
- 13/12, photos v3 (#32): fixes from Rafa and Sarah's review, new Alga cover, every piece ends with a detail close-up. Tool `materiais/ferramentas/tratamento-fotos/treat3.py` (per-photo options, see `docs/knowledge/photo-treatment.md`); inputs in `materiais/ferramentas/tratamento-fotos/entrada/`, output copied to `src/assets/pieces/`. "preço especial" seal ready (#33): `special: true` on a piece; no piece marked until Sarah picks.
- 16/12: one page per piece (`src/pages/pecas/[slug].astro`, URL from the name via `pageSlug`: renaming a piece changes its link) with share (native sheet, copy, WhatsApp) and "Quero essa" (copies the link, opens the DM); share in the lightbox too (`src/lib/share.ts`). FAQ with Sarah's answers (`home.faq`, also FAQPage JSON-LD and `/llms.txt`). Angra dos Reis (RJ) in about, title and Google data (`site.city`). SEO: sitemap, robots, llms.txt, Search Console file in `public/`.
- 19/12: 11 pieces (new: Coqueiro, Mini Bag Preta, one phone photo each, white balance matched to the studio beige, no cutout: the rembg venv is gone). Green "pronta entrega" tag (`ready: true`, `.ready` in `global.css`): Coqueiro, Mini Bag Preta, Alga, Vela (Castanha and Pôr do Sol reserved); ready pieces sort first by themselves; remove the flag when one sells. Measures from her 18/12 post on Coqueiro, Mini, Castanha, Pôr do Sol, Vela. Material tag hidden while all pieces share one material (`showMaterialTag`). Lighter share button with a share icon.
- Open questions for Rafa: cut a 2 s clip from `macrame-antigo-painel-pronto.mp4`?; prices on the site (default: no).

## Stack
- Astro (static output, zero JS by default, `astro:assets` image optimization, content via a data file)
- React via `@astrojs/react` only where interactivity is needed (`client:visible` islands); `@gsap/react` `useGSAP` inside them
- GSAP (ScrollTrigger, SplitText, DrawSVG: all GSAP plugins are free and ship in the `gsap` npm package)
- Lenis smooth scroll driven by the GSAP ticker (`autoRaf: false`, `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.lagSmoothing(0)`, import `lenis/dist/lenis.css`)
- Fonts self-hosted via Fontsource: `@fontsource/archivo-black` (display), `@fontsource-variable/manrope` (text), `@fontsource/caveat` (handwritten accents)
- Look: handmade neo-brutalism in Sarah's colors (moss + brown lead, dark orange accent). See `docs/decisions/0001-neo-brutalism.md`

## How to run
```
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serves dist/
```
Must work on Windows, macOS and Linux (team rule).

## Project-specific rules
- Respect `prefers-reduced-motion`: every animation needs a no-motion fallback.
- Pieces/photos come from one data file so new items need no layout changes.
- Never download her Instagram media without asking Rafa; prefer originals she sends.
- Raw media stays in `materiais/` (git-ignored, personal and heavy); only curated, resized copies go to `src/assets/pieces/`.
- Copy is warm and short, never condescending.
- Link files in `public/` with `withBase()` from `src/lib/url.ts`, never a bare `/file` (no-op at the root on Cloudflare, safe if a sub-path returns).

## Code map
- Copy and links (DM, Instagram): `src/data/site.ts`; home page sections (hero, process, about, order): `src/data/home.ts`
- Home animations (Lenis, SplitText, DrawSVG thread, reveals via `data-*` hooks): `src/scripts/home.ts`; thread divider: `src/components/Thread.astro`
- Pieces: `src/data/pieces.ts` + photos in `src/assets/pieces/` (referenced by file name; no photo = illustrated placeholder); optional `size` (cm) and `fits` show on the card and lightbox (no size = "Medidas: —"; real measures pending from Sarah); optional `special: true` shows the "preço especial" star (`src/lib/special.ts`, styles `.special` in `global.css`); the measures link opens the size guide popover (`#guia-medidas`, copy in `home.pieces.sizeGuide`); videos are off the site for now (13/12)
- Gallery lightbox (#4): React island `src/components/PieceLightbox.tsx` wrapping the static grid; slides (AVIF/WebP srcsets, video) built at build time in `src/lib/gallery.ts`
- Videos: `npm run video -- <raw.mp4> <slug>` makes `public/videos/<slug>.mp4` (720x1280 H.264, no audio) + poster in `src/assets/pieces/`; ffmpeg comes from the `ffmpeg-static` dev dependency
- Brand tokens (colors, fonts, spacing): `src/styles/global.css`
- Layout/head/meta: `src/layouts/Base.astro` (`noindex` prop for hidden pages)
- Share image + iOS icon: `scripts/og/card.html` → `npm run og` → `public/og.jpg`, `public/apple-touch-icon.png`

## Where things are
Root holds only `README.md` and this file; documentation lives in `docs/`.
- Requirements, brand, Sarah's story and colors: `docs/requirements.md`
- Logo concepts: `docs/brand/logo-concepts.html`
- Architecture and decisions: `docs/architecture.md`, `docs/decisions/`
- Deploy: `docs/deploy.md`
- Traps and learnings: `docs/knowledge/INDEX.md`
