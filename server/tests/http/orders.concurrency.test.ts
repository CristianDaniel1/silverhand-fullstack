import { beforeEach, describe, expect, test } from 'vitest';
import { createInstrument, signIn } from './factories.ts';
import { API, expirePendingOrders, paymentGateway, prisma, resetDatabase } from './test-app.ts';

const APPROVED_CARD = {
  number: '4242 4242 4242 4242',
  holderName: 'Johnny S',
  expiry: '12/40',
  cvv: '123',
};
const DECLINED_CARD = { ...APPROVED_CARD, number: '4000 0000 0000 0002' };
const HOUR_MS = 60 * 60 * 1000;

const stockOf = async (id: number) => {
  const instrument = await prisma.instrument.findUniqueOrThrow({ where: { id } });
  return instrument.stock;
};

const statusOf = async (id: string) => {
  const order = await prisma.order.findUniqueOrThrow({ where: { id } });
  return order.status;
};

const repeat = <Result>(times: number, run: () => PromiseLike<Result>) =>
  Promise.all(Array.from({ length: times }, run));

/** A signed-in customer with 2 of the 5 units of an instrument in the cart. */
const customerWithCart = async () => {
  const { session, user } = await signIn();
  const instrument = await createInstrument({ stock: 5 });
  await session
    .post(`${API}/cart/items`)
    .send({ instrumentId: instrument.id, quantity: 2 })
    .expect(201);
  return { session, user, instrument };
};

const customerWithOrder = async (payment: object = { paymentMethod: 'PIX' }) => {
  const customer = await customerWithCart();
  const { body: order } = await customer.session.post(`${API}/orders`).send(payment).expect(201);
  return { ...customer, order };
};

describe('Simultaneous order requests', () => {
  beforeEach(resetDatabase);

  test('restocks once when an order is canceled many times at once', async () => {
    const { session, instrument, order } = await customerWithOrder();

    const responses = await repeat(5, () => session.post(`${API}/orders/${order.id}/cancel`));

    expect(responses.map(({ status }) => status).sort()).toEqual([200, 422, 422, 422, 422]);
    expect(await stockOf(instrument.id)).toBe(5);
  });

  test('places a single order when the checkout is sent many times at once', async () => {
    const { session, instrument } = await customerWithCart();

    const responses = await repeat(3, () =>
      session.post(`${API}/orders`).send({ paymentMethod: 'PIX' }),
    );

    expect(responses.map(({ status }) => status).sort()).toEqual([201, 422, 422]);
    expect(await prisma.order.count()).toBe(1);
    expect(await stockOf(instrument.id)).toBe(3);
  });

  test('either cancels or pays an order, never both', async () => {
    const { session, instrument, order } = await customerWithOrder();

    const [canceled, paid] = await Promise.all([
      session.post(`${API}/orders/${order.id}/cancel`),
      session.post(`${API}/orders/${order.id}/payment/pix/confirm`),
    ]);

    expect([canceled.status, paid.status].sort()).toEqual([200, 422]);
    const wasCanceled = canceled.status === 200;
    expect(await statusOf(order.id)).toBe(wasCanceled ? 'CANCELED' : 'PAID');
    expect(await stockOf(instrument.id)).toBe(wasCanceled ? 5 : 3);
  });

  test('keeps one charge when an order is paid by card many times at once', async () => {
    const { session, order } = await customerWithOrder({
      paymentMethod: 'CARD',
      card: DECLINED_CARD,
    });

    const responses = await repeat(3, () =>
      session.post(`${API}/orders/${order.id}/payment/card`).send({ card: APPROVED_CARD }),
    );

    const approved = responses.filter(({ status }) => status === 200);
    expect(approved).toHaveLength(1);
    const payment = await prisma.payment.findUniqueOrThrow({ where: { orderId: order.id } });
    expect(payment.status).toBe('APPROVED');
    expect(paymentGateway.refunds).not.toContain(payment.providerRef);
  });

  test('refunds a card approved after the order was canceled', async () => {
    const { session, instrument, order } = await customerWithOrder({
      paymentMethod: 'CARD',
      card: DECLINED_CARD,
    });
    paymentGateway.duringCharge = () =>
      session.post(`${API}/orders/${order.id}/cancel`).expect(200);

    const { body } = await session
      .post(`${API}/orders/${order.id}/payment/card`)
      .send({ card: APPROVED_CARD })
      .expect(422);

    expect(body.code).toBe('PAYMENT_NOT_PENDING');
    expect(await statusOf(order.id)).toBe('CANCELED');
    expect(await stockOf(instrument.id)).toBe(5);
    expect(paymentGateway.refunds).toHaveLength(1);
  });

  test('refunds a paid order once', async () => {
    const { order, instrument } = await customerWithOrder({
      paymentMethod: 'CARD',
      card: APPROVED_CARD,
    });
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });

    await repeat(3, () =>
      admin.patch(`${API}/orders/${order.id}/status`).send({ status: 'REFUNDED' }),
    );

    expect(paymentGateway.refunds).toHaveLength(1);
    expect(await stockOf(instrument.id)).toBe(5);
  });

  test('sells the same instruments to carts filled in opposite orders', async () => {
    const instruments = [await createInstrument(), await createInstrument()];
    const buyers = await Promise.all([signIn(), signIn()]);
    for (const [index, { session }] of buyers.entries()) {
      const ordered = index ? instruments.toReversed() : instruments;
      for (const { id } of ordered) {
        await session.post(`${API}/cart/items`).send({ instrumentId: id }).expect(201);
      }
    }

    const responses = await Promise.all(
      buyers.map(({ session }) => session.post(`${API}/orders`).send({ paymentMethod: 'PIX' })),
    );

    expect(responses.map(({ status }) => status)).toEqual([201, 201]);
  });

  test('sums units added to the cart at the same time', async () => {
    const { session } = await signIn();
    const instrument = await createInstrument({ stock: 5 });

    const responses = await repeat(4, () =>
      session.post(`${API}/cart/items`).send({ instrumentId: instrument.id }),
    );

    expect(responses.map(({ status }) => status)).toEqual([201, 201, 201, 201]);
    const { body: cart } = await session.get(`${API}/cart`).expect(200);
    expect(cart.totalItems).toBe(4);
  });
});

describe('Payment gateway failures', () => {
  beforeEach(resetDatabase);

  test('undoes a Pix order whose code could not be created', async () => {
    const { session, instrument } = await customerWithCart();
    paymentGateway.isDown = true;

    await session.post(`${API}/orders`).send({ paymentMethod: 'PIX' }).expect(500);

    expect(await prisma.order.count()).toBe(0);
    expect(await stockOf(instrument.id)).toBe(5);
    const { body: cart } = await session.get(`${API}/cart`).expect(200);
    expect(cart.totalItems).toBe(2);
  });

  test('keeps a card order open to a retry', async () => {
    const { session } = await customerWithCart();
    paymentGateway.isDown = true;

    const { body: order } = await session
      .post(`${API}/orders`)
      .send({ paymentMethod: 'CARD', card: APPROVED_CARD })
      .expect(201);
    expect(order).toMatchObject({ status: 'PENDING_PAYMENT', payment: { status: 'DECLINED' } });

    paymentGateway.isDown = false;
    const { body: paid } = await session
      .post(`${API}/orders/${order.id}/payment/card`)
      .send({ card: APPROVED_CARD })
      .expect(200);
    expect(paid.status).toBe('PAID');
  });

  test('keeps an order paid when its refund fails', async () => {
    const { order, instrument } = await customerWithOrder({
      paymentMethod: 'CARD',
      card: APPROVED_CARD,
    });
    const { session: admin } = await signIn({ role: 'ADMIN_ROLE' });
    paymentGateway.isDown = true;

    await admin.patch(`${API}/orders/${order.id}/status`).send({ status: 'REFUNDED' }).expect(500);

    expect(await statusOf(order.id)).toBe('PAID');
    expect(await stockOf(instrument.id)).toBe(3);
  });
});

describe('Unpaid orders', () => {
  beforeEach(resetDatabase);

  const placedHoursAgo = (id: string, hours: number) =>
    prisma.order.update({
      where: { id },
      data: { orderedAt: new Date(Date.now() - hours * HOUR_MS) },
    });

  test('are canceled and restocked after 24 hours', async () => {
    const { order: stale, instrument } = await customerWithOrder();
    const { order: recent } = await customerWithOrder();
    const { order: paid, session } = await customerWithOrder();
    await session.post(`${API}/orders/${paid.id}/payment/pix/confirm`).expect(200);
    await placedHoursAgo(stale.id, 25);
    await placedHoursAgo(recent.id, 23);
    await placedHoursAgo(paid.id, 25);

    await expirePendingOrders.execute();

    expect(await statusOf(stale.id)).toBe('CANCELED');
    expect(await stockOf(instrument.id)).toBe(5);
    expect(await statusOf(recent.id)).toBe('PENDING_PAYMENT');
    expect(await statusOf(paid.id)).toBe('PAID');
  });
});
