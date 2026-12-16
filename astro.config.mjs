// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Cloudflare Pages (docs/deploy.md): served at the root, so no `base`.
// Keep linking files in public/ through withBase() (src/lib/url.ts): it costs nothing
// and keeps working if the site ever moves under a sub-path again.
// With a custom domain (issue #8), `site` becomes the domain.
export default defineConfig({
  site: 'https://atelie-nos-do-mar.pages.dev',
  integrations: [react()],
  build: {
    // One page with ~24 KB of CSS: inlining it removes the render-blocking request.
    inlineStylesheets: 'always',
  },
});
