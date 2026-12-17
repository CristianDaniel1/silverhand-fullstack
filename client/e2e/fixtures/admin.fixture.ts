import type { Page } from '@playwright/test';
import { expect, test as customerTest } from './customer.fixture';
import { E2E_API_URL, SEED_ADMIN } from './e2e.constants';

/**
 * `adminPage`: a page already signed in as the seed admin. The sign-in goes through the API
 * (the page shares its cookies), since the login form is covered by the purchase spec.
 */
export const test = customerTest.extend<{ adminPage: Page }>({
  adminPage: async ({ page }, use) => {
    const response = await page.request.post(`${E2E_API_URL}/auth/login`, { data: SEED_ADMIN });
    expect(response.ok(), await response.text()).toBe(true);

    await use(page);
  },
});

export { expect };
