import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves this site from https://USERNAME.github.io/REPOSITORY-NAME/.
// A relative base ('./') makes every asset URL relative to index.html, so the
// build works under ANY repository name (and on a custom domain) without edits.
// If you prefer an absolute base, set VITE_BASE, e.g. VITE_BASE=/my-repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE || './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
    cssCodeSplit: false,
  },
});
