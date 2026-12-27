import { defineConfig } from 'vitest/config';

// A relative base lets the site work from any folder, such as GitHub Pages.
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 1050 },
  test: { include: ['src/**/*.test.ts'] },
});
