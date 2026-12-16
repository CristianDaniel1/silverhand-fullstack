import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/shared/testing/setup.ts'],
    css: false,
    // Playwright specs (e2e/) run with `pnpm e2e`, not with Vitest.
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
