import { defineConfig } from 'vite';

// base: './' so the built files work from any sub-path (GitHub Pages project pages, Vercel, Netlify).
export default defineConfig({
  base: './',
  server: { host: true },
  // inline the character / crowd pictures (each < 64 KB) so dist/ and the one-file artifact need no image files
  build: { assetsInlineLimit: 64 * 1024 },
});
