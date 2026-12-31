import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site has two real HTML pages, so links and refreshes work on
// GitHub Pages without a client-side router.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        project: resolve(import.meta.dirname, 'project/index.html'),
      },
    },
  },
});
