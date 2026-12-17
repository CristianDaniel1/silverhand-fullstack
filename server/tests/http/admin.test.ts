import request from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, signIn } from './factories.ts';
import { API, app, resetDatabase } from './test-app.ts';

const APPROVED_CARD = {
  number: '4242 4242 4242 4242',
  holderName: 'Johnny S',
  expiry: '12/40',
  cvv: '123',
};

describe('Admin', () => {
  beforeEach(resetDatabase);

  test('summarizes orders, revenue and low stock for admins', async () => {
    const lowStock = await createInstrument({ price: 1000, stock: 4 });
    await createInstrument({ stock: 20 });
    await createInstrument({ stock: 0, archived: true });
    const { session: customer } = await signIn({ zipCode: '01311000' });

    await customer.post(`${API}/cart/items`).send({ instrumentId: lowStock.id, quantity: 1 });
    await customer
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', card: APPROVED_CARD })
      .expect(201);
    await customer.post(`${API}/cart/items`).send({ instrumentId: lowStock.id, quantity: 1 });
    await customer.post(`${API}/orders`).send({ paymentMethod: 'PIX' }).expect(201);

    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    const { body } = await admin.get(`${API}/admin/summary`).expect(200);

    expect(body.ordersByStatus).toEqual({
      PENDING_PAYMENT: 1,
      PAID: 1,
      SHIPPED: 0,
      DELIVERED: 0,
      CANCELED: 0,
      REFUNDED: 0,
    });
    expect(body.revenue).toBe(1059.9);
    expect(body.lowStock).toEqual([expect.objectContaining({ id: lowStock.id, stock: 2 })]);
  });

  test('is for admins only', async () => {
    await request(app).get(`${API}/admin/summary`).expect(401);
    const { session: customer } = await signIn();
    await customer.get(`${API}/admin/summary`).expect(403);
  });
});
