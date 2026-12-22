import { defineConfig, devices } from '@playwright/test';

// Smoke test of the demo build (pnpm e2e:demo): the store served as static files, with no API
// at all; the mock API of src/demo answers in the browser, as on the published demo.
const DEMO_PORT = 5175;
const DEMO_URL = `http://localhost:${DEMO_PORT}`;
const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: './e2e-demo',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 2 : 0,
  reporter: isCi
    ? [['html', { open: 'never', outputFolder: 'playwright-report-demo' }], ['github']]
    : [['list'], ['html', { open: 'never', outputFolder: 'playwright-report-demo' }]],
  timeout: 60_000,
  expect: { timeout: 10_000 },

  use: {
    baseURL: DEMO_URL,
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    serviceWorkers: 'allow',
  },

  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],

  webServer: {
    command: `pnpm exec vite build --mode demo --outDir dist-demo --emptyOutDir && pnpm exec vite preview --outDir dist-demo --port ${DEMO_PORT} --strictPort`,
    url: DEMO_URL,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
