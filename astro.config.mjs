// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// `site` becomes the final domain once it is chosen (issue #8).
export default defineConfig({
  integrations: [react()],
});
