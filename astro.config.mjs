// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: {
    build: {
      // three.js core (~700 kB) is lazy-loaded via dynamic import on the js-01 page
      chunkSizeWarningLimit: 800,
    },
  },
});
