# Web quality (Lighthouse, share card)

- Measure: `npm run build && npx astro preview`, then `npx lighthouse@12 <url> --form-factor=mobile` 3x; perf swings ±8 between runs, read the median.
- LCP = hero photo. Never fade it in (`autoAlpha`): Lighthouse counts LCP only once opacity > 0, so a JS fade adds ~2 s render delay. Start pose lives in CSS (`.motion-pending [data-hero-photo]`), GSAP animates transform only.
- CSS is inlined (`build.inlineStylesheets: 'always'`): one page, ~24 KB, removes the render-blocking request.
- `<Picture formats={['avif','webp']}>` + a 640 w step: phones (412 px × 1.75 dpr) skip the 800 w file.
- Focus on photos: single colored outline disappears on same-color bags; use ink outline + paper `::after` ring.
- Overflow at 375 px: absolute decorations with negative `right` push the page sideways; `body { overflow-x: hidden }` does not stop it on mobile. Check `scrollTo(50,0); scrollX`.
- Share card: edit `scripts/og/card.html`, run `npm run og` (local Chrome/Edge, `CHROME_PATH` to override) → `public/og.jpg` (keep < 300 KB for WhatsApp) + `public/apple-touch-icon.png`.
- og:image/canonical need `site` in astro.config; Base.astro omits them without it; public/ files go through `withBase()` (src/lib/url.ts).
- Playwright MCP caches the page across rebuilds: add `?v=N` to the URL.
