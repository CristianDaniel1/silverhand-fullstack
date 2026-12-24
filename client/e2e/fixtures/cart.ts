import { expect, type APIRequestContext } from '@playwright/test';
import { E2E_API_URL, SEED_GUITAR } from './e2e.constants';

/** Puts one seed guitar in the cart of whoever `request` is signed in as. */
export const addSeedGuitarToCart = async (request: APIRequestContext) => {
  const guitar = await request.get(`${E2E_API_URL}/instruments/${SEED_GUITAR.slug}`);
  await expect(guitar).toBeOK();
  const { id: instrumentId } = (await guitar.json()) as { id: number };

  const addToCart = await request.post(`${E2E_API_URL}/cart/items`, {
    data: { instrumentId, quantity: 1 },
  });
  await expect(addToCart).toBeOK();
};
