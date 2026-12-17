import type { OrderQuote } from '../interfaces/order-quote.interface';
import type { Order, OrderPayment } from '../interfaces/order.interface';

export const buildPayment = (overrides: Partial<OrderPayment> = {}): OrderPayment => ({
  method: 'PIX',
  status: 'PENDING',
  amount: 900,
  installments: 1,
  pixCode: '00020126SILVERHAND5204000053039865802BR',
  cardLast4: null,
  paidAt: null,
  ...overrides,
});

export const buildOrder = (overrides: Partial<Order> = {}): Order => ({
  id: 'a1b2c3d4-0000-4000-8000-000000000001',
  userId: '0e7dc832-b949-49ed-9882-e496cfac5b3e',
  status: 'PENDING_PAYMENT',
  nextStatuses: ['PAID', 'CANCELED'],
  orderedAt: '2026-12-15T12:00:00.000Z',
  updatedAt: '2026-12-15T12:00:00.000Z',
  subtotal: 1000,
  shippingCost: 0,
  discount: 100,
  total: 900,
  shipping: {
    recipientName: 'Cristian Daniel',
    zipCode: '01311000',
    address: 'Av. Paulista, 1000',
  },
  payment: buildPayment(),
  items: [
    {
      id: 1,
      instrumentId: 7,
      instrumentName: 'Guitarra Fender Stratocaster',
      instrumentImage: null,
      unitPrice: 1000,
      quantity: 1,
      lineTotal: 1000,
    },
  ],
  ...overrides,
});

export const buildQuote = (overrides: Partial<OrderQuote> = {}): OrderQuote => ({
  subtotal: 1000,
  shippingCost: 59.9,
  discount: 100,
  total: 959.9,
  maxInstallments: 9,
  ...overrides,
});
