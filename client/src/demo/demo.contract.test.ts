/**
 * Contract between the demo API and the store: every call goes through the real client
 * functions, which check each response with the same zod schemas used against the API. A
 * handler that drifts from the API's shape fails here (INVALID_RESPONSE), not on the demo site.
 *
 * Only this file may reach into the features (see eslint.config.js).
 */
import { beforeEach, describe, expect, test } from 'vitest';
import {
  archiveInstrument,
  changeUserRole,
  createInstrument,
  fetchAdminInstrument,
  fetchAdminInstruments,
  fetchAdminSummary,
  fetchUsers,
  removeInstrumentImage,
  restoreInstrument,
  updateInstrument,
} from '@/features/admin/api/admin.api';
import { fetchSession, login, logout, register } from '@/features/auth/api/auth.api';
import { addToCart, fetchCart, updateCartItem } from '@/features/cart/api/cart.api';
import {
  fetchCatalogFacets,
  fetchInstrument,
  fetchInstruments,
} from '@/features/catalog/api/catalog.api';
import {
  cancelOrder,
  confirmPixPayment,
  createOrder,
  fetchMyOrders,
  fetchOrder,
  fetchOrderQuote,
  fetchStoreOrders,
  payOrderWithCard,
  updateOrderStatus,
} from '@/features/orders/api/orders.api';
import { updateUser } from '@/features/profile/api/profile.api';
import {
  deleteReview,
  fetchAuthoredReviews,
  fetchInstrumentReviews,
  fetchMyReview,
  saveReview,
} from '@/features/reviews/api/reviews.api';
import { DEMO_ACCOUNT } from '@/shared/constants/demo.constants';
import { server } from '@/shared/testing/msw/server';
import { TEST_CARD_NUMBERS } from './data/test-cards.data';
import { resetDb } from './db/demo-db';
import { demoHandlers } from './handlers';

const SHIPPING = {
  recipientName: 'Fã do Johnny',
  zipCode: '01311000',
  address: 'Av. Paulista, 1000',
};
const APPROVED_CARD = {
  number: '4242424242424242',
  holderName: 'FA DO JOHNNY',
  expiry: '12/30',
  cvv: '123',
};

const putInCart = async () => {
  const { items } = await fetchInstruments({ page: 1, limit: 1 });
  const [instrument] = items;
  if (!instrument) throw new Error('The demo seed has no instruments');
  return addToCart({ instrumentId: instrument.id, quantity: 1 });
};

describe('demo API contract', () => {
  beforeEach(() => {
    localStorage.clear();
    resetDb();
    server.use(...demoHandlers);
  });

  test('catalog and session', async () => {
    const page = await fetchInstruments({ page: 1, category: 'guitarra' });
    const [first] = page.items;
    expect(first).toBeDefined();
    if (!first) return;

    await expect(fetchInstrument(first.slug)).resolves.toMatchObject({ id: first.id });
    await expect(fetchCatalogFacets()).resolves.toBeDefined();
    await expect(fetchSession()).resolves.toMatchObject({ email: DEMO_ACCOUNT.email });

    await logout();
    await expect(
      login({ email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password }),
    ).resolves.toMatchObject({ role: 'ADMIN_ROLE' });

    await logout();
    const newcomer = await register({
      name: 'Judy Alvarez',
      email: 'judy@exemplo.dev',
      cpf: '48291730504',
      zipCode: '01311000',
      address: 'Rua Lizzie, 77',
      password: 'braindance',
    });
    expect(newcomer.role).toBe('USER_ROLE');
  });

  test('cart, checkout and the customer side of orders', async () => {
    const line = await putInCart();
    await expect(updateCartItem({ id: line.id, quantity: 2 })).resolves.toMatchObject({
      quantity: 2,
    });
    await expect(fetchCart()).resolves.toMatchObject({ totalItems: 2 });
    await expect(
      fetchOrderQuote({ zipCode: '01311000', paymentMethod: 'PIX' }),
    ).resolves.toBeDefined();

    const pixOrder = await createOrder({ paymentMethod: 'PIX', shipping: SHIPPING });
    await expect(confirmPixPayment(pixOrder.id)).resolves.toMatchObject({ status: 'PAID' });

    await putInCart();
    const declined = await createOrder({
      paymentMethod: 'CARD',
      shipping: SHIPPING,
      card: { ...APPROVED_CARD, number: TEST_CARD_NUMBERS.declined },
      installments: 1,
    });
    await expect(
      payOrderWithCard({ orderId: declined.id, card: APPROVED_CARD, installments: 2 }),
    ).resolves.toMatchObject({ status: 'PAID' });

    await putInCart();
    const toCancel = await createOrder({ paymentMethod: 'PIX', shipping: SHIPPING });
    await expect(cancelOrder(toCancel.id)).resolves.toMatchObject({ status: 'CANCELED' });

    await expect(fetchOrder(pixOrder.id)).resolves.toMatchObject({ id: pixOrder.id });
    expect((await fetchMyOrders()).length).toBeGreaterThanOrEqual(3);

    const session = await fetchSession();
    await expect(
      updateUser({ id: session.id, user: { phoneNumber: '11912345678' } }),
    ).resolves.toMatchObject({ phoneNumber: '11912345678' });
  });

  test('admin panel', async () => {
    await expect(fetchAdminSummary()).resolves.toBeDefined();

    const orders = await fetchStoreOrders({ status: 'PAID' });
    const [paid] = orders.items;
    expect(paid).toBeDefined();
    if (paid) {
      await expect(
        updateOrderStatus({ orderId: paid.id, status: 'SHIPPED' }),
      ).resolves.toMatchObject({ status: 'SHIPPED' });
    }

    const instruments = await fetchAdminInstruments({ archived: 'include', page: 1 });
    const withImages = instruments.items.find((instrument) => instrument.images.length > 0);
    const image = withImages?.images[0];
    expect(image).toBeDefined();
    if (withImages && image) {
      await expect(
        removeInstrumentImage({ instrumentId: withImages.id, imageId: image.id }),
      ).resolves.toBeDefined();
    }

    const created = await createInstrument({
      name: 'Arasaka Killer',
      brand: 'Samurai',
      category: 'GUITARRA',
      stringNum: 6,
      price: 4999.9,
      stock: 3,
      isFeatured: false,
      description: null,
      legend: null,
      specs: { Corpo: 'Mogno' },
    });
    await expect(fetchAdminInstrument(created.id)).resolves.toMatchObject({ id: created.id });
    await expect(
      updateInstrument({ id: created.id, instrument: { ...created, stock: 5 } }),
    ).resolves.toMatchObject({ stock: 5 });
    await expect(archiveInstrument(created.id)).resolves.toMatchObject({ archived: true });
    await expect(restoreInstrument(created.id)).resolves.toMatchObject({ archived: false });

    const users = await fetchUsers({ page: 1 });
    const customer = users.items.find((user) => user.role === 'USER_ROLE');
    expect(customer).toBeDefined();
    if (customer) {
      await expect(
        changeUserRole({ userId: customer.id, role: 'ADMIN_ROLE' }),
      ).resolves.toMatchObject({ role: 'ADMIN_ROLE' });
    }
  });

  test('reviews: public list, purchase check and the own review', async () => {
    const { items } = await fetchInstruments({ page: 1, limit: 1 });
    const [instrument] = items;
    if (!instrument) throw new Error('The demo seed has no instruments');

    const page = await fetchInstrumentReviews({ instrumentId: instrument.id, page: 1 });
    expect(page.summary.count).toBe(instrument.rating.count);
    expect(page.summary.count).toBeGreaterThan(0);

    await expect(fetchMyReview(instrument.id)).resolves.toEqual({ canReview: false, review: null });
    await expect(
      saveReview({ instrumentId: instrument.id, rating: 5, comment: '' }),
    ).rejects.toMatchObject({ code: 'REVIEW_NOT_ALLOWED' });

    await putInCart();
    const order = await createOrder({ paymentMethod: 'PIX', shipping: SHIPPING });
    await confirmPixPayment(order.id);

    await expect(
      saveReview({ instrumentId: instrument.id, rating: 4, comment: 'Braço confortável.' }),
    ).resolves.toMatchObject({ rating: 4, authorName: 'Fã J.' });
    await expect(fetchAuthoredReviews(1)).resolves.toMatchObject({
      items: [{ rating: 4, instrument: { id: instrument.id, slug: instrument.slug } }],
    });
    const rated = await fetchInstrument(instrument.slug);
    expect(rated.rating.count).toBe(instrument.rating.count + 1);

    await deleteReview(instrument.id);
    await expect(fetchMyReview(instrument.id)).resolves.toMatchObject({ review: null });
  });
});
