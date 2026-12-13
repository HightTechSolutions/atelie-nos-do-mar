# Requirements

Gift from Rafa to his girlfriend, **Sarah Fernandes** (owner of Ateliê Nós do Mar). Two deliverables: the site and the recording manual (`docs/specs/001-manual-gravacao/spec.md`). The manual ends with a "surprise": the link to the site.

## Sarah (told by Rafa, 12/12/2026)
- Sarah Fernandes, 27. Started with macramê; over the last years she has been diving, little by little, into crochet and found herself in bags, exploring colors, textures and cuts. This is the story for the "about" section (macramê → crochet → bags).
- Her favorite colors: **moss green and brown (the main ones)**, darker orange, black, white.

## Visual direction (decided 12/12/2026, see `docs/decisions/0001-neo-brutalism.md`)
- **Handmade neo-brutalism**: heavy grotesque titles (Archivo Black), thick black outlines, solid offset shadows, bento-style cards, stickers/badges, pill tags. Her real photos fill the cards; Caveat handwriting as notes.
- Palette: moss green + brown lead, darker orange (#D0611C) as accent, black and warm white as base. Pink/raspberry from her first posts only as small details.
- Logo (final, 12/12/2026): **concept 3, Estrela**: her signature "Nós" in a dark-orange disc inside a **moss** starburst, hard black shadow, warm-white wave. Files: `src/assets/brand/logo-estrela.svg` (main), `logo-estrela-marrom.svg` (brown variant), `logo-1-tinta.svg` (one ink, for stamps/labels); site component `src/components/Logo.astro` (`horizontal` prop adds "ateliê / nós do mar"); favicon `public/favicon.svg`. All concepts: `docs/brand/logo-concepts.html` (artifact https://claude.ai/artifact/XdmRnUFNt6HdkWbgCEPogJ).
- Idea parked for a later round: a **shell** mark (concha do mar = ponto concha do crochê, fan lines from the center, scalloped edge). Keep her palette, not the coral/teal one that came with it.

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
- **NFR-01** "Designer" quality in the handmade neo-brutalist direction above: heavy grotesque type, outlines and hard shadows, handwritten accents, warm white background, moss/brown/dark orange palette, a hand-drawn "thread" line (SVG) that draws itself on scroll.
- **NFR-02** Mobile first (her audience comes from Instagram on phones). Lighthouse mobile 90+.
- **NFR-03** Images optimized (AVIF/WebP, responsive sizes); videos muted, `playsinline`, poster frame.
- **NFR-04** Animations respect `prefers-reduced-motion`.
- **NFR-05** Free static hosting; works with a custom domain later.
- **NFR-06** Build runs on Windows, macOS and Linux.

## Open questions
- Real photos/videos: originals are in `materiais/` (git-ignored; videos already muted and renamed by content). Curating them is issue #5.
- Video `materiais/videos/macrame-antigo-painel-pronto.mp4` was named "cortar e mandar 2 seg": confirm with Rafa whether to cut a 2 s clip.
- Custom domain (e.g. `atelienosdomar.com.br`, ~R$40/year at registro.br): Rafa decides.
- Does she want prices on the site, or "sob encomenda" only? (Default: no prices.)
