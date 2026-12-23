import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { offline } from './tools/offline/plugin.ts';

export default defineConfig({
  plugins: [react(), offline()],
  // Relative asset paths plus hash routing let the same build run at a domain
  // root or under /<repository-name>/ on GitHub Pages without changes.
  base: './',
  // One file on purpose: it is saved for offline use in one go, about 220 kB compressed.
  build: { chunkSizeWarningLimit: 900 },
  test: {
    environment: 'jsdom',
    include: ['{src,tools}/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
});
