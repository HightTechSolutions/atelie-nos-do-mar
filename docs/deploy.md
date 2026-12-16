# Deploy

Host: **Cloudflare Pages** (free plan), the same setup as `car-copilot`. Address: `https://atelie-nos-do-mar.pages.dev`.

Until 16/12 the site was on GitHub Pages (`highttechsolutions.github.io/atelie-nos-do-mar/`, issue #7). It moved because Cloudflare serves it at the root of its own address, works with a private repo, adds a preview URL per deploy and takes a custom domain (#8) with free HTTPS.

## How
- `.github/workflows/deploy.yml`: every PR installs and builds; every push to `main` also runs `wrangler pages deploy dist --project-name=atelie-nos-do-mar`.
- The deploy step is skipped until the secrets exist, so the workflow stays green before setup.
- `npm ci --omit=dev`: production dependencies only, so the `ffmpeg-static` dev dependency (used locally by `npm run video`) does not download its ~80 MB binary on every build. Everything `astro build` needs is in `dependencies`.
- Node 22 (`node-version` in the workflow).
- `astro.config.mjs`: `site` is the address, no `base` (served at the root). Keep linking files in `public/` through `withBase()` from `src/lib/url.ts`: it is a no-op now and protects a future sub-path.
- `public/_headers`: `/_astro/*` (hashed files) cached forever; HTML revalidated.

Check it locally:
```
npm run build
npm run preview   # http://localhost:4321/
```

## One-time setup (Rafa, needs the Cloudflare account)
1. Create the project: `npx wrangler pages project create atelie-nos-do-mar --production-branch=main` (logged in), or dashboard > Workers & Pages > Create > Pages > Direct Upload.
2. GitHub repo secrets, same values as `car-copilot` (names only here): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. With `gh`: `gh secret set CLOUDFLARE_API_TOKEN` and `gh secret set CLOUDFLARE_ACCOUNT_ID` (each asks for the value).
3. Merge to `main` (or Actions > Build and deploy > Run workflow).
4. Open the address on the phone (375 px) and on the computer (1280 px): photos, gallery, video, fonts, animations, favicon, share preview (og:image).
5. Turn off GitHub Pages (Settings > Pages > Unpublish) so there is only one address.

## Custom domain
Issue #8: register a `.com.br` at registro.br and add it in the Pages project (Custom domains). Then set `site` in `astro.config.mjs` to the domain.
