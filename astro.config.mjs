// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// GitHub Pages for now (issue #7): the site lives under /atelie-nos-do-mar/.
// Files in public/ must be linked through withBase() (src/lib/url.ts).
// With a custom domain (issue #8), `site` becomes the domain and `base` goes away.
export default defineConfig({
  site: 'https://highttechsolutions.github.io',
  base: '/atelie-nos-do-mar',
  integrations: [react()],
  build: {
    // One page with ~24 KB of CSS: inlining it removes the render-blocking request.
    inlineStylesheets: 'always',
  },
});
