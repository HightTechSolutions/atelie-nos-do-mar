# Astro islands: traps

- `client:visible` watches the island's children with an IntersectionObserver. A wrapper with `display: contents` has no box and never "becomes visible", so the island never hydrates (no error, clicks just do nothing). Give the island root a real box (`display: block`).
- Images for a React island: `getImage()` runs only on the server. Build the srcsets in the page frontmatter (`src/lib/gallery.ts`) and pass plain strings as props.
- GSAP `autoAlpha` sets `visibility: hidden`: a `<dialog>` opened with `showModal()` while its panel tweens from `autoAlpha: 0` gets no initial focus. Tween `opacity` instead.
- Lenis keeps eating wheel/touch inside a modal: put `data-lenis-prevent` on the dialog and `lenis.stop()` while it is open (event `lightbox:toggle` in `home.ts`).
