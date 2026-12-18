# Deploy

Host: **Cloudflare Pages** (free plan), the same setup as `car-copilot`. Address: `https://atelie-nos-do-mar.pages.dev`.

Until 16/12 the site was on GitHub Pages (`highttechsolutions.github.io/atelie-nos-do-mar/`, issue #7). It moved because Cloudflare serves it at the root of its own address, works with a private repo, adds a preview URL per deploy and takes a custom domain (#8) with free HTTPS.

## How
- `.github/workflows/deploy.yml`: every PR installs and builds; every push to `main` also runs `wrangler pages deploy dist --project-name=atelie-nos-do-mar`.
- When the secrets are missing, the deploy step is skipped and a warning ("Not deployed") shows on the run, so a green run without that warning means it was published.
- The secrets can be repo or org secrets. Since 18/12 `CLOUDFLARE_ACCOUNT_ID` is an org secret (all repos); a repo secret with the same name wins over the org one.
- `NPM_CONFIG_OMIT=dev` (job env): production dependencies only, also for the `npm i wrangler` of wrangler-action, so the `ffmpeg-static` dev dependency (used locally by `npm run video`) does not download its ~80 MB binary on every build. Everything `astro build` needs is in `dependencies`.
- Node 22 (`node-version` in the workflow).
- `astro.config.mjs`: `site` is the address, no `base` (served at the root). Keep linking files in `public/` through `withBase()` from `src/lib/url.ts`: it is a no-op now and protects a future sub-path.
- `public/_headers`: `/_astro/*` (hashed files) cached forever; HTML revalidated.

Check it locally:
```
npm run build
npm run preview   # http://localhost:4321/
```

## One-time setup (Rafa, needs the Cloudflare account)
1. Pages project `atelie-nos-do-mar`: already created (16/12, classic Pages; new wrangler versions needed `--force` to avoid creating a Workers project).
2. GitHub repo secrets (names only here). The token must be a real **API token** (My Profile > API Tokens > template "Edit Cloudflare Workers"): the one in car-copilot on 16/12 was rejected ("This bearer token type is no longer supported"): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. With `gh`: `gh secret set CLOUDFLARE_API_TOKEN` and `gh secret set CLOUDFLARE_ACCOUNT_ID` (each asks for the value).
3. Merge to `main` (or Actions > Build and deploy > Run workflow).
4. Open the address on the phone (375 px) and on the computer (1280 px): photos, gallery, video, fonts, animations, favicon, share preview (og:image).
5. Turn off GitHub Pages (Settings > Pages > Unpublish) so there is only one address.

## Custom domain
Issue #8: register a `.com.br` at registro.br and add it in the Pages project (Custom domains). Then set `site` in `astro.config.mjs` to the domain.
