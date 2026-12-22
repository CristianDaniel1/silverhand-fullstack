import { describe, expect, test } from 'vitest';
import { chargeCard } from './card.rules';
import { maxInstallmentsFor, pixPriceOf, priceOrder } from './pricing.rules';

// Same numbers as the API's tests (server/tests/http/orders.test.ts), so both stay in step.
describe('demo pricing', () => {
  test('charges regional shipping and takes 10% off the items with Pix', () => {
    expect(priceOrder(2000, '01311000', 'PIX')).toEqual({
      subtotal: 2000,
      shippingCost: 59.9,
      discount: 200,
      total: 1859.9,
    });
    expect(priceOrder(2000, '90000000', 'CARD')).toMatchObject({
      shippingCost: 79.9,
      total: 2079.9,
    });
    expect(priceOrder(3000, '69000000', 'CARD').shippingCost).toBe(0);
  });

  test('offers up to 10 installments of at least R$ 100', () => {
    expect(maxInstallmentsFor(1000)).toBe(10);
    expect(maxInstallmentsFor(350)).toBe(3);
    expect(maxInstallmentsFor(50)).toBe(1);
    expect(pixPriceOf(1999.9)).toBe(1799.91);
  });

  test('approves valid test cards and declines the published one', () => {
    const card = { holderName: 'FA', expiry: '12/40', cvv: '123' };
    expect(chargeCard({ ...card, number: '4242 4242 4242 4242' })).toEqual({
      isApproved: true,
      last4: '4242',
    });
    expect(chargeCard({ ...card, number: '4000 0000 0000 0002' }).isApproved).toBe(false);
    expect(chargeCard({ ...card, number: '1234 5678 9012 3456' }).declineReason).toBe(
      'Número de cartão inválido',
    );
  });
});
