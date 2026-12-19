# Deploy

Host: **Cloudflare Pages** (free plan), the same setup as `car-copilot`. Address: `https://atelienosdomar.pages.dev`.

Until 16/12 the site was on GitHub Pages (`highttechsolutions.github.io/atelie-nos-do-mar/`, issue #7). It moved because Cloudflare serves it at the root of its own address, works with a private repo, adds a preview URL per deploy and takes a custom domain (#8) with free HTTPS.

The old address now only redirects to the new one, keeping the path (`.github/pages-redirect/`, workflow `old-address-redirect.yml`, run by hand; issue #37). To take it down for good instead: repo Settings > Pages > Unpublish.

## How
- `.github/workflows/deploy.yml`: every PR installs and builds; every push to `main` also runs `wrangler pages deploy dist --project-name=atelienosdomar`.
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
1. Pages project `atelienosdomar`: already created (16/12, classic Pages; it replaced a first project, `atelie-nos-do-mar`, for a shorter address; new wrangler versions needed `--force` to avoid creating a Workers project).
2. GitHub repo secrets (names only here). The token must be a real **API token** (My Profile > API Tokens > template "Edit Cloudflare Workers"): the one in car-copilot on 16/12 was rejected ("This bearer token type is no longer supported"): `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. With `gh`: `gh secret set CLOUDFLARE_API_TOKEN` and `gh secret set CLOUDFLARE_ACCOUNT_ID` (each asks for the value).
3. Merge to `main` (or Actions > Build and deploy > Run workflow).
4. Open the address on the phone (375 px) and on the computer (1280 px): photos, gallery, video, fonts, animations, favicon, share preview (og:image).
5. Turn off GitHub Pages (Settings > Pages > Unpublish) so there is only one address.

## Custom domain
Issue #8: register a `.com.br` at registro.br and add it in the Pages project (Custom domains). Then set `site` in `astro.config.mjs` to the domain.

## Google (SEO)
- In the build: title with what people search for (`site.seoTitle` in `src/data/site.ts`), description, canonical, Open Graph, `robots.txt` and `sitemap.xml` built from `site` (`src/pages/`), and schema.org `Organization` + `WebSite` JSON-LD with the Instagram link (`src/layouts/Base.astro`).
- Google Search Console (Rafa, once, with his Google account): Add property > **URL prefix** > the site address > method **HTML tag**. Copy only the `content` value, set it as `PUBLIC_GOOGLE_SITE_VERIFICATION` when building (repo variable `GOOGLE_SITE_VERIFICATION` for the workflow, or in the shell for a local deploy), deploy, click Verify. Then Sitemaps > submit `sitemap.xml`, and URL Inspection > Request indexing.
- With a custom domain (#8) use a **Domain** property (DNS check) and submit the sitemap again.
- What moves the ranking most for a small brand: the site link in the Instagram bio, a custom domain, and a Google Business Profile if the ateliê sells locally.
- AI assistants (ChatGPT search leans on Bing, Gemini on Google): `robots.txt` allows every crawler, and `/llms.txt` (`src/pages/llms.txt.ts`) is a plain-text summary built from the site data. Also add the site in **Bing Webmaster Tools** (it can import the Search Console property).

## Visits
Cloudflare **Web Analytics** (free, no cookies, no consent banner): set up 19/12 as a manual site (dashboard > Analytics > Web analytics > `atelienosdomar.pages.dev`); the beacon is in `src/layouts/Base.astro` (production builds only, token `site.analyticsToken`, SPA mode). The lightbox pushes the piece URL while open, so "top paths" `/pecas/<name>/` = bags opened in the gallery plus direct visits to the piece page. Visits, countries, devices and referrers show up there. Search Console and Bing Webmaster Tools (imported from Search Console) are set up, sitemap submitted to both (19/12). Searches that led to the site (queries, clicks, position) are in Google Search Console > Performance.
