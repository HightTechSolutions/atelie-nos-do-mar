# Deploy

Host now: **GitHub Pages**, built by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`. A first version for Sarah to see and comment on (issue #7). Cloudflare Pages and a custom domain (#8) come later.

Address: `https://highttechsolutions.github.io/atelie-nos-do-mar/` (not published yet).

## Blocker: private repo
GitHub Pages does not publish private repos on the Free plan, and this repo is private. Publishing needs Rafa to decide to make the repo **public**. If it goes public, anyone can read the code, the docs and the photos in `src/assets/` (the raw `materiais/` folder is git-ignored and never goes up). Check the history for anything that should not be public before switching.

## How the build works
- Official Astro action (`withastro/action`) installs, builds and uploads `dist/`; `actions/deploy-pages` publishes it.
- Node 22 (`node-version` in the workflow).
- `NPM_CONFIG_OMIT=dev`: installs production dependencies only, so the `ffmpeg-static` dev dependency (used locally by `npm run video`) does not download its ~80 MB binary on every build. Everything `astro build` needs is in `dependencies`.
- `astro.config.mjs` has `site: 'https://highttechsolutions.github.io'` and `base: '/atelie-nos-do-mar'`: the site lives under a sub-path. Images from `astro:assets` and bundled CSS/JS get the prefix on their own; **files in `public/` (favicon, videos, a future og:image) must go through `withBase()`** from `src/lib/url.ts`. In-page anchors (`#pecas`) need nothing.

Check it locally the same way:
```
npm run build
npm run preview   # http://localhost:4321/atelie-nos-do-mar/
```

## First setup (once, by Rafa)
1. Decide on making the repo public (see Blocker). Settings → General → Danger Zone → Change visibility.
2. Settings → **Pages** → Build and deployment → Source: **GitHub Actions**.
3. Merge to `main` (or Actions → Deploy to GitHub Pages → Run workflow). The run shows the address at the end.
4. Open the address on the phone (375 px) and on the computer (1280 px): photos, gallery, video, fonts, animations, favicon.
5. Write the address here and in issue #7.

## Later: Cloudflare Pages
Keeps the repo private and adds PR previews. Settings: build command `npm ci --omit=dev && npm run build`, output `dist`, env `SKIP_DEPENDENCY_INSTALL=true`, Node pinned with `NODE_VERSION=22` (the Pages image defaults to Node 18). Remove `base` from `astro.config.mjs` and set `site` to the new address.

## Custom domain
Issue #8: register a `.com.br` at registro.br and point it at the host. With a domain, `base` goes away and `site` becomes the domain.
