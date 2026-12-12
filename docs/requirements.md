# Requirements

Gift from Rafa to his girlfriend (owner of Ateliê Nós do Mar). Two deliverables: the site and the recording manual (`docs/specs/001-manual-gravacao/spec.md`). The manual ends with a "surprise": the link to the site.

## Brand (read from https://www.instagram.com/atelienosdomar/ on 12/12/2026)
- Name: **Ateliê Nós do Mar**. Handle `@atelienosdomar`. Bio: ".-. peças artesanais / .-. encomendas via DM".
- Logo: orange circle (~#F7941D) with the word "Nós" in a black handwritten signature stroke.
- Work: bags and bag handles in crochet / fio de malha (t-shirt yarn). Palette seen in the posts: pinks, raspberry/crimson red (~#C2123F), soft beige background.
- One post uses a hand-drawn pink frame over a red background: hand-drawn strokes are part of her visual language.
- Small, new account (2 posts, ~105 followers in Dec 2026). Orders come through Instagram DM.
- "Nós" = knots (crochet) + "we"; "do Mar" = of the sea. Good material for the concept: thread, knots, waves.

## Functional (FR)
- **FR-01** One-page site in Portuguese: hero with logo/name and a short line, the pieces (gallery), the process (hands working, video), about her, how to order.
- **FR-02** Pieces come from a single data file (name, photo(s), optional video, colors, short text). Adding a piece = adding an entry + dropping the image in a folder.
- **FR-03** Main call to action: "Encomende pela DM" linking to `https://ig.me/m/atelienosdomar` (open DM) plus a link to the profile. No cart, no payments.
- **FR-04** Gallery supports photos and short vertical videos (Reels made with the new kit), lazy-loaded.
- **FR-05** Optional later: a hidden route for the recording manual v2 (see spec 001).

## Non-functional (NFR)
- **NFR-01** "Designer" quality, modern and chic, in her Instagram style: big editorial serif type, handwritten accents, warm off-white background, her orange/pink/red as accents, a hand-drawn "thread" line (SVG) that draws itself on scroll.
- **NFR-02** Mobile first (her audience comes from Instagram on phones). Lighthouse mobile 90+.
- **NFR-03** Images optimized (AVIF/WebP, responsive sizes); videos muted, `playsinline`, poster frame.
- **NFR-04** Animations respect `prefers-reduced-motion`.
- **NFR-05** Free static hosting; works with a custom domain later.
- **NFR-06** Build runs on Windows, macOS and Linux.

## Open questions
- Real photos/videos: Rafa gets the originals from her (better than downloading from Instagram). Until then, use tasteful placeholders.
- Custom domain (e.g. `atelienosdomar.com.br`, ~R$40/year at registro.br): Rafa decides.
- Her name/story for the "about" section: Rafa provides.
- Does she want prices on the site, or "sob encomenda" only? (Default: no prices.)
