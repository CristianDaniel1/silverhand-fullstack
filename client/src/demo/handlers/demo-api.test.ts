import { beforeEach, describe, expect, test } from 'vitest';
import { DEMO_ACCOUNT, demoResetToken } from '@/shared/constants/demo.constants';
import { server } from '@/shared/testing/msw/server';
import { resetDb } from '../db/demo-db';
import { apiPath } from '../utils/api-url.utils';
import { demoHandlers } from '.';

const call = async (path: string, init?: RequestInit) => {
  const response = await fetch(apiPath(path), {
    ...init,
    headers: { 'Content-Type': 'application/json' },
  });
  const body: unknown = response.status === 204 ? null : await response.json();
  return { status: response.status, body: body as Record<string, never> };
};

const post = (path: string, body: unknown) =>
  call(path, { method: 'POST', body: JSON.stringify(body) });

describe('demo API', () => {
  beforeEach(() => {
    localStorage.clear();
    resetDb();
    server.use(...demoHandlers);
  });

  test('turns the cart into an order, reserving stock, and gives it back on cancel', async () => {
    const { body: page } = await call('/instruments?category=guitarra&limit=1');
    const [guitar] = page.items as { id: number; stock: number }[];
    expect(guitar).toBeDefined();
    if (!guitar) return;

    await post('/cart/items', { instrumentId: guitar.id, quantity: 2 });
    const { status, body: order } = await post('/orders', { paymentMethod: 'PIX' });
    expect(status).toBe(201);
    expect(order).toMatchObject({ status: 'PENDING_PAYMENT', nextStatuses: ['PAID', 'CANCELED'] });

    const afterOrder = await call(`/instruments/${guitar.id}`);
    expect(afterOrder.body.stock).toBe(guitar.stock - 2);
    expect((await call('/cart')).body.totalItems).toBe(0);

    await post(`/orders/${String(order.id)}/cancel`, {});
    expect((await call(`/instruments/${guitar.id}`)).body.stock).toBe(guitar.stock);
  });

  test('answers like the API when the rules say no', async () => {
    const emptyCart = await post('/orders', { paymentMethod: 'PIX' });
    expect(emptyCart).toEqual({
      status: 422,
      body: { error: 'O carrinho está vazio', code: 'EMPTY_CART' },
    });

    const tooMany = await post('/cart/items', { instrumentId: 1, quantity: 11 });
    expect(tooMany.body.code).toBe('QUANTITY_LIMIT');

    await post('/auth/logout', {});
    expect((await call('/cart')).status).toBe(401);
    const wrongPassword = await post('/auth/login', {
      email: 'demo@silverhand.dev',
      password: 'x',
    });
    expect(wrongPassword.body.code).toBe('INVALID_CREDENTIALS');
  });

  test('hides archived instruments from everyone but admins', async () => {
    await call('/instruments/1', { method: 'DELETE' });
    expect((await call('/instruments/1')).status).toBe(200);

    await post('/auth/logout', {});
    expect((await call('/instruments/1')).status).toBe(404);
    expect((await call('/instruments?archived=include')).body.total).toBe(31);
  });

  test('resets a password with the link the demo shows instead of an e-mail', async () => {
    const token = demoResetToken(DEMO_ACCOUNT.email);

    expect((await post('/auth/reset-password', { token, newPassword: 'nova-senha' })).status).toBe(
      200,
    );
    expect((await post('/auth/reset-password', { token: 'x', newPassword: 'a' })).status).toBe(400);
    await post('/auth/logout', {});
    const login = await post('/auth/login', { email: DEMO_ACCOUNT.email, password: 'nova-senha' });
    expect(login.status).toBe(200);
  });
});
