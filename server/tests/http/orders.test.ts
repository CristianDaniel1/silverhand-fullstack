import request from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, signIn } from './factories.ts';
import { API, app, prisma, resetDatabase } from './test-app.ts';

const APPROVED_CARD = {
  number: '4242 4242 4242 4242',
  holderName: 'Johnny S',
  expiry: '12/40',
  cvv: '123',
};
const DECLINED_CARD = { ...APPROVED_CARD, number: '4000 0000 0000 0002' };

const stockOf = async (id: number) =>
  (await prisma.instrument.findUniqueOrThrow({ where: { id } })).stock;

/** A signed-in customer with one instrument (quantity 2) in the cart. */
const customerWithCart = async ({ price = 1000, stock = 5 } = {}) => {
  const { user, session } = await signIn({ zipCode: '01311000' });
  const instrument = await createInstrument({ price, stock });
  await session
    .post(`${API}/cart/items`)
    .send({ instrumentId: instrument.id, quantity: 2 })
    .expect(201);
  return { user, session, instrument };
};

describe('Orders', () => {
  beforeEach(resetDatabase);

  test('quotes shipping and the Pix discount for the cart', async () => {
    const { session } = await customerWithCart({ price: 1000 });

    const pix = await session
      .get(`${API}/orders/quote?zipCode=01311000&paymentMethod=PIX`)
      .expect(200);
    expect(pix.body).toEqual({
      subtotal: 2000,
      shippingCost: 59.9,
      discount: 200,
      total: 1859.9,
      maxInstallments: 10,
    });

    const card = await session
      .get(`${API}/orders/quote?zipCode=90000-000&paymentMethod=CARD`)
      .expect(200);
    expect(card.body).toMatchObject({ shippingCost: 79.9, discount: 0, total: 2079.9 });
  });

  test('places a Pix order: reserves stock, empties the cart and waits for the payment', async () => {
    const { session, instrument, user } = await customerWithCart({ price: 1000, stock: 5 });

    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'PIX' })
      .expect(201);

    expect(order).toMatchObject({
      status: 'PENDING_PAYMENT',
      nextStatuses: ['PAID', 'CANCELED'],
      total: 1859.9,
      shipping: { recipientName: user.name, zipCode: '01311000' },
      payment: {
        method: 'PIX',
        status: 'PENDING',
        pixCode: expect.stringContaining('BR.GOV.BCB.PIX'),
      },
      items: [{ instrumentId: instrument.id, quantity: 2, unitPrice: 1000, lineTotal: 2000 }],
    });
    expect(await stockOf(instrument.id)).toBe(3);
    expect((await session.get(`${API}/cart`)).body.totalItems).toBe(0);

    const paid = await session.post(`${API}/orders/${order.id}/payment/pix/confirm`).expect(200);
    expect(paid.body).toMatchObject({ status: 'PAID', payment: { status: 'APPROVED' } });
  });

  test('keeps the order prices even if the catalog changes later', async () => {
    const { session, instrument } = await customerWithCart({ price: 1000 });
    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'PIX' })
      .expect(201);

    await prisma.instrument.update({
      where: { id: instrument.id },
      data: { price: '5000.00', name: 'Outro nome' },
    });

    const { body } = await session.get(`${API}/orders/${order.id}`).expect(200);
    expect(body.items[0]).toMatchObject({ unitPrice: 1000, instrumentName: instrument.name });
  });

  test('charges approved cards in installments right away', async () => {
    const { session } = await customerWithCart({ price: 2500 });

    const { body } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', installments: 10, card: APPROVED_CARD })
      .expect(201);

    expect(body).toMatchObject({
      status: 'PAID',
      total: 5000,
      payment: { method: 'CARD', status: 'APPROVED', installments: 10, cardLast4: '4242' },
    });
    expect(JSON.stringify(body)).not.toContain('4242424242424242');
  });

  test('keeps declined card orders pending, allows a retry and a cancellation', async () => {
    const { session, instrument } = await customerWithCart({ stock: 5 });

    const { body: declined } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', card: DECLINED_CARD })
      .expect(201);
    expect(declined).toMatchObject({ status: 'PENDING_PAYMENT', payment: { status: 'DECLINED' } });

    const retried = await session
      .post(`${API}/orders/${declined.id}/payment/card`)
      .send({ card: APPROVED_CARD, installments: 2 })
      .expect(200);
    expect(retried.body.status).toBe('PAID');

    await session.post(`${API}/orders/${declined.id}/cancel`).expect(422);
    expect(await stockOf(instrument.id)).toBe(3);
  });

  test('puts stock back when a pending order is canceled', async () => {
    const { session, instrument } = await customerWithCart({ stock: 5 });
    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'PIX' })
      .expect(201);

    const canceled = await session.post(`${API}/orders/${order.id}/cancel`).expect(200);
    expect(canceled.body).toMatchObject({ status: 'CANCELED', payment: { status: 'CANCELED' } });
    expect(await stockOf(instrument.id)).toBe(5);
  });

  test('requires card data, a valid installment count and a non-empty cart', async () => {
    const { session } = await customerWithCart({ price: 150 });

    const noCard = await session.post(`${API}/orders`).send({ paymentMethod: 'CARD' }).expect(400);
    expect(noCard.body.code).toBe('CARD_REQUIRED');

    const tooManyInstallments = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', installments: 10, card: APPROVED_CARD })
      .expect(400);
    expect(tooManyInstallments.body.code).toBe('INVALID_INSTALLMENTS');

    await session.delete(`${API}/cart`).expect(204);
    const empty = await session.post(`${API}/orders`).send({ paymentMethod: 'PIX' }).expect(422);
    expect(empty.body.code).toBe('EMPTY_CART');
  });

  test('sells the last unit only once under concurrent checkouts', async () => {
    const lastUnit = await createInstrument({ stock: 1 });
    const buyers = await Promise.all([signIn(), signIn()]);
    for (const { session } of buyers) {
      await session.post(`${API}/cart/items`).send({ instrumentId: lastUnit.id }).expect(201);
    }

    const results = await Promise.all(
      buyers.map(({ session }) => session.post(`${API}/orders`).send({ paymentMethod: 'PIX' })),
    );

    expect(results.map((result) => result.status).sort()).toEqual([201, 422]);
    expect(await stockOf(lastUnit.id)).toBe(0);
  });

  test('shows orders only to their owner and admins', async () => {
    const { session: owner } = await customerWithCart();
    const { body: order } = await owner
      .post(`${API}/orders`)
      .send({ paymentMethod: 'PIX' })
      .expect(201);

    const { session: stranger } = await signIn();
    await stranger.get(`${API}/orders/${order.id}`).expect(404);
    await stranger.post(`${API}/orders/${order.id}/cancel`).expect(404);
    await stranger.get(`${API}/orders`).expect(403);

    const mine = await owner.get(`${API}/orders/mine`).expect(200);
    expect(mine.body.items).toHaveLength(1);

    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    await admin.get(`${API}/orders/${order.id}`).expect(200);
    const all = await admin.get(`${API}/orders?status=PENDING_PAYMENT`).expect(200);
    expect(all.body.total).toBe(1);
  });

  test('lets admins move orders along the life cycle only', async () => {
    const { session, instrument } = await customerWithCart({ stock: 5 });
    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', card: APPROVED_CARD })
      .expect(201);
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });

    const skip = await admin
      .patch(`${API}/orders/${order.id}/status`)
      .send({ status: 'DELIVERED' })
      .expect(422);
    expect(skip.body.code).toBe('INVALID_ORDER_TRANSITION');

    await admin.patch(`${API}/orders/${order.id}/status`).send({ status: 'SHIPPED' }).expect(200);
    const delivered = await admin
      .patch(`${API}/orders/${order.id}/status`)
      .send({ status: 'DELIVERED' })
      .expect(200);
    expect(delivered.body).toMatchObject({ status: 'DELIVERED', nextStatuses: [] });
    expect(await stockOf(instrument.id)).toBe(3);

    await session
      .patch(`${API}/orders/${order.id}/status`)
      .send({ status: 'REFUNDED' })
      .expect(403);
  });

  test('refunds paid orders and restocks', async () => {
    const { session, instrument } = await customerWithCart({ stock: 5 });
    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', card: APPROVED_CARD })
      .expect(201);
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });

    const refunded = await admin
      .patch(`${API}/orders/${order.id}/status`)
      .send({ status: 'REFUNDED' })
      .expect(200);
    expect(refunded.body).toMatchObject({ status: 'REFUNDED', payment: { status: 'REFUNDED' } });
    expect(await stockOf(instrument.id)).toBe(5);
  });

  test('requires authentication', async () => {
    await request(app).post(`${API}/orders`).send({ paymentMethod: 'PIX' }).expect(401);
  });
});
