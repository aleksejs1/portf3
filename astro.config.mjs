// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://kovalovs.lv',
  redirects: {
    '/cv2': '/cv/',
    '/cv3': '/cv/',
  },
  // Keep the spaces between inline elements: the Astro 7 default ('jsx') strips them.
  compressHTML: true,
  vite: {
    build: {
      // Vite's default browsers. Astro targets only the latest ones, which drops vendor prefixes.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
  },
});
