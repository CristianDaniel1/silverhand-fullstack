import { describe, expect, test } from 'vitest';
import { OrderPricingService } from '../../src/domain/orders/services/order-pricing.service.ts';
import { Money } from '../../src/domain/shared/value-objects/money.value-object.ts';

const pricingService = new OrderPricingService();

describe('OrderPricingService', () => {
  test('ships for free from the threshold', () => {
    expect(pricingService.calculateShipping(Money.fromDecimal(3000), '90000000').cents).toBe(0);
  });

  test('charges a flat rate by region below the threshold', () => {
    const subtotal = Money.fromDecimal(1000);
    expect(pricingService.calculateShipping(subtotal, '01311000').toDecimal()).toBe(59.9);
    expect(pricingService.calculateShipping(subtotal, '90000000').toDecimal()).toBe(79.9);
    expect(pricingService.calculateShipping(subtotal, '60000000').toDecimal()).toBe(99.9);
  });

  test('gives the Pix discount on the items only', () => {
    const pricing = pricingService.price(Money.fromDecimal(1000), '01311000', 'PIX');
    expect(pricing.discount.toDecimal()).toBe(100);
    expect(pricing.total.toDecimal()).toBe(959.9);
  });

  test('charges cards without discount', () => {
    const pricing = pricingService.price(Money.fromDecimal(5000), '01311000', 'CARD');
    expect(pricing.discount.cents).toBe(0);
    expect(pricing.total.toDecimal()).toBe(5000);
  });

  test('limits installments by the minimum installment value', () => {
    expect(pricingService.maxInstallmentsFor(Money.fromDecimal(5000))).toBe(10);
    expect(pricingService.maxInstallmentsFor(Money.fromDecimal(350))).toBe(3);
    expect(pricingService.maxInstallmentsFor(Money.fromDecimal(50))).toBe(1);
    expect(() => pricingService.assertValidInstallments(Money.fromDecimal(350), 4)).toThrow(
      /1 a 3x/,
    );
  });

  test('prices a single item paid with Pix', () => {
    expect(pricingService.pixPriceOf(Money.fromDecimal(1999.9)).toDecimal()).toBe(1799.91);
  });
});
