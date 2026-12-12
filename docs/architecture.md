# Architecture

## Overview
Static one-page site built with Astro. Content lives in `src/data/pieces.ts` (typed array) and images in `src/assets/pieces/`, resolved by file name through `import.meta.glob` in `src/lib/media.ts` and optimized by `astro:assets`. Site copy and links live in `src/data/site.ts`. Animations are client-side scripts in a single module: Lenis smooth scroll driven by the GSAP ticker, ScrollTrigger reveals, SplitText headline reveals, DrawSVG for the "thread" line.

## Main decisions
- **Astro** over Next/Vite SPA: content site, ships zero JS by default, built-in image optimization (`astro:assets`, `import.meta.glob` for a folder of images). Rafa knows Vue/Angular; Astro components are plain HTML-like templates, easy for him and for Claude to edit.
- **React only where needed** (decided by Rafa, 12/12): `@astrojs/react` integration. Static parts are `.astro` (or `.tsx` rendered to HTML without a `client:` directive); interactive parts (gallery lightbox, video player, manual interactions) are React components hydrated with `client:visible`. Rafa is learning React, so interactive pieces are written in React rather than vanilla JS. Use `@gsap/react` (`useGSAP`) inside React components; page-level scroll animations stay in a plain script.
- **GSAP** (ScrollTrigger, SplitText, DrawSVGPlugin): all plugins are free and in the `gsap` npm package; register with `gsap.registerPlugin(...)`. SplitText `mask: "lines"` for clean reveals.
- **Lenis** for smooth scroll: `new Lenis({ autoRaf: false })`, `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`, import `lenis/dist/lenis.css`. Disabled when `prefers-reduced-motion`.
- **Fonts via Fontsource** (self-hosted, no Google Fonts request): Archivo Black (display, neo-brutalist titles), Manrope Variable (text), Caveat (handwritten notes echoing her logo). Fraunces was dropped with the neo-brutalist decision (ADR 0001).
- **Styling**: plain CSS with tokens in `src/styles/global.css` (`--stroke`, `--shadow`, palette); `.card` and `.btn` carry the neo-brutalist outline + hard shadow.
- No CMS for now: she updates through Rafa + Claude. Revisit (e.g. Decap/TinaCMS) only if she wants to self-edit.

## Dependencies
Astro 7, `@astrojs/react` 7, React 19, `gsap`, `@gsap/react`, `lenis`, `@fontsource/archivo-black`, `@fontsource-variable/manrope`, `@fontsource/caveat`. Node 22.12+.
