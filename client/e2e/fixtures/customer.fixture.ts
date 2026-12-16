import { test as base, expect } from '@playwright/test';

/** API of the end-to-end run (see playwright.config.ts). */
const E2E_API_URL = 'http://localhost:3100/api/v1';

export interface Customer {
  name: string;
  email: string;
  password: string;
}

/** Eleven digits that differ between runs and workers (the API wants a unique CPF). */
const uniqueCpf = (seed: number) => String(seed).slice(-11).padStart(11, '7');

/**
 * `customer`: a new account created through the API before each test, so every test starts
 * signed out with an empty cart and no orders, whatever the other tests did.
 */
export const test = base.extend<{ customer: Customer }>({
  customer: async ({ request }, use, testInfo) => {
    const seed = Date.now() * 10 + testInfo.workerIndex;
    const customer: Customer = {
      name: 'Fã do Johnny',
      email: `fa.${seed}@silverhand.test`,
      password: 'samurai2077',
    };

    const response = await request.post(`${E2E_API_URL}/auth/register`, {
      data: {
        ...customer,
        cpf: uniqueCpf(seed),
        zipCode: '01311000',
        address: 'Avenida Paulista, 1000, Bela Vista, São Paulo - SP',
      },
    });
    expect(response.ok(), await response.text()).toBe(true);

    await use(customer);
  },
});

export { expect };
