import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Builds a milestone review copy into preview-dist/. It is not the release build.
export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  plugins: [react()],
  base: './',
  publicDir: false,
  build: {
    outDir: fileURLToPath(new URL('../../preview-dist', import.meta.url)),
    emptyOutDir: true,
  },
});
