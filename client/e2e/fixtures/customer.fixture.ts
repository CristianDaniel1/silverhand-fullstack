import { randomInt, randomUUID } from 'node:crypto';
import { test as base, expect } from '@playwright/test';
import { E2E_API_URL } from './e2e.constants';

export interface Customer {
  name: string;
  email: string;
  password: string;
}

/** Eleven random digits (the API wants a unique CPF per account). */
const randomCpf = () => Array.from({ length: 11 }, () => randomInt(10)).join('');

/**
 * `customer`: a new account created through the API before each test, so every test starts
 * signed out with an empty cart and no orders, whatever the other tests did.
 */
export const test = base.extend<{ customer: Customer }>({
  customer: async ({ request }, use) => {
    const customer: Customer = {
      name: 'Fã do Johnny',
      email: `fa.${randomUUID()}@silverhand.test`,
      password: 'samurai2077',
    };

    const response = await request.post(`${E2E_API_URL}/auth/register`, {
      data: {
        ...customer,
        cpf: randomCpf(),
        zipCode: '01311000',
        address: 'Avenida Paulista, 1000, Bela Vista, São Paulo - SP',
      },
    });
    expect(response.ok(), await response.text()).toBe(true);

    await use(customer);
  },
});

export { expect };
