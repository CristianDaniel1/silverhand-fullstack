import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, signIn } from './factories.ts';
import { API, resetDatabase } from './test-app.ts';

describe('Cart', () => {
  beforeEach(resetDatabase);

  test('starts empty and accumulates items', async () => {
    const { session } = await signIn();
    const guitar = await createInstrument({ price: 1500.5 });

    const empty = await session.get(`${API}/cart`).expect(200);
    expect(empty.body).toMatchObject({ items: [], totalItems: 0, subtotal: 0 });

    await session.post(`${API}/cart/items`).send({ instrumentId: guitar.id }).expect(201);
    const merged = await session
      .post(`${API}/cart/items`)
      .send({ instrumentId: guitar.id, quantity: 2 })
      .expect(201);
    expect(merged.body).toMatchObject({ quantity: 3, lineTotal: 4501.5 });

    const cart = await session.get(`${API}/cart`).expect(200);
    expect(cart.body).toMatchObject({ totalItems: 3, subtotal: 4501.5 });
  });

  test('respects stock and the per-item limit', async () => {
    const { session } = await signIn();
    const lastUnits = await createInstrument({ stock: 2 });

    const { body } = await session
      .post(`${API}/cart/items`)
      .send({ instrumentId: lastUnits.id, quantity: 3 })
      .expect(422);
    expect(body.code).toBe('OUT_OF_STOCK');

    await session
      .post(`${API}/cart/items`)
      .send({ instrumentId: lastUnits.id, quantity: 11 })
      .expect(422);
  });

  test('sets quantities and removes items', async () => {
    const { session } = await signIn();
    const guitar = await createInstrument();
    const added = await session
      .post(`${API}/cart/items`)
      .send({ instrumentId: guitar.id })
      .expect(201);

    const updated = await session
      .patch(`${API}/cart/items/${added.body.id}`)
      .send({ quantity: 4 })
      .expect(200);
    expect(updated.body.quantity).toBe(4);

    await session.delete(`${API}/cart/items/${added.body.id}`).expect(204);
    const cart = await session.get(`${API}/cart`).expect(200);
    expect(cart.body.items).toEqual([]);
  });

  test("never touches another user's cart", async () => {
    const { session: owner } = await signIn();
    const { session: intruder } = await signIn();
    const guitar = await createInstrument();
    const added = await owner
      .post(`${API}/cart/items`)
      .send({ instrumentId: guitar.id })
      .expect(201);

    await intruder.patch(`${API}/cart/items/${added.body.id}`).send({ quantity: 9 }).expect(404);
    await intruder.delete(`${API}/cart/items/${added.body.id}`).expect(404);

    const cart = await owner.get(`${API}/cart`).expect(200);
    expect(cart.body.items[0].quantity).toBe(1);
  });

  test('empties the whole cart', async () => {
    const { session } = await signIn();
    await session
      .post(`${API}/cart/items`)
      .send({ instrumentId: (await createInstrument()).id })
      .expect(201);

    await session.delete(`${API}/cart`).expect(204);
    const cart = await session.get(`${API}/cart`).expect(200);
    expect(cart.body.totalItems).toBe(0);
  });
});
