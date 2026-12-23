import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Claude: set base to '/<repository-name>/' for GitHub Pages deployment.
});
