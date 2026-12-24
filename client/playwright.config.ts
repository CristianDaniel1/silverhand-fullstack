import { defineConfig, devices } from '@playwright/test';

// The end-to-end run has its own API (port 3100) on its own database (silverhand_e2e,
// recreated by scripts/start-e2e-api.ts) and its own Vite (5174), so the dev servers and
// the unit-test database are never touched. Docker (Postgres and Mailpit) must be up.
const API_PORT = 3100;
const WEB_PORT = 5174;
const WEB_URL = `http://localhost:${WEB_PORT}`;
const API_URL = `http://localhost:${API_PORT}/api/v1`;
const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  reporter: isCi
    ? [['html', { open: 'never' }], ['github']]
    : [['list'], ['html', { open: 'never' }]],
  timeout: 60_000,
  expect: { timeout: 10_000 },

  use: {
    baseURL: WEB_URL,
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
  },

  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],

  webServer: [
    {
      command: 'node ../scripts/start-e2e-api.ts',
      url: `http://localhost:${API_PORT}/health`,
      reuseExistingServer: false,
      timeout: 180_000,
      env: {
        PORT: String(API_PORT),
        APP_URL: WEB_URL,
        API_PUBLIC_URL: `http://localhost:${API_PORT}`,
        ACCEPTED_ORIGINS: WEB_URL,
        LOG_LEVEL: 'warn',
        // Every test signs in from the same address, which would hit the limit of 20 per 15 min.
        RATE_LIMIT_ENABLED: 'false',
      },
    },
    {
      // --bypass-lock: runs beside a dev server of the same project (pnpm dev on 5173).
      command: `pnpm exec vite --port ${WEB_PORT} --strictPort --bypass-lock`,
      url: WEB_URL,
      reuseExistingServer: false,
      timeout: 120_000,
      env: { VITE_API_URL: API_URL },
    },
  ],
});
