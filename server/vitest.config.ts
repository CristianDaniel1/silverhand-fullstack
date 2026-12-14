import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // Set before setup.ts loads .env.test, so the API runs in test mode (no rate limits).
    env: { NODE_ENV: 'test' },
    setupFiles: ['./tests/setup.ts'],
    // API tests share one test database.
    fileParallelism: false,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/generated/**'],
    },
  },
});
