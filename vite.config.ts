import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base: './' makes every asset reference relative, so the built site works
// from a GitHub Pages repository sub-path (https://user.github.io/repo/).
export default defineConfig({
  base: './',
  plugins: [react()],
  // The preview server is also shared through a temporary public tunnel
  // (trycloudflare) for coursework demos, so allow any host header.
  preview: {
    allowedHosts: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
});
