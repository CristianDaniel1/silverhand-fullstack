import type { PaymentMethod } from '../../payments/constants/payment.constants.ts';
import { CustomError } from '../../shared/errors/custom.error.ts';
import { Money } from '../../shared/value-objects/money.value-object.ts';
import {
  DEFAULT_SHIPPING_RATE,
  FREE_SHIPPING_THRESHOLD,
  MAX_INSTALLMENTS,
  MIN_INSTALLMENT_VALUE,
  PIX_DISCOUNT_PERCENT,
  SHIPPING_RATES,
} from '../constants/pricing.constants.ts';
import type { OrderPricing } from '../interfaces/order-pricing.interface.ts';

/** Pricing rules of an order: shipping, Pix discount and card installments. */
export class OrderPricingService {
  /**
   * Shipping cost for a delivery: free above the threshold, otherwise a flat rate by region.
   *
   * @param subtotal - Sum of the items.
   * @param zipCode - Destination CEP (8 digits).
   */
  calculateShipping(subtotal: Money, zipCode: string): Money {
    if (subtotal.isGreaterThanOrEqual(FREE_SHIPPING_THRESHOLD)) return Money.ZERO;

    const regionDigit = zipCode.charAt(0);
    const shippingRate = SHIPPING_RATES.find((rate) => rate.regionDigits.includes(regionDigit));
    return shippingRate?.rate ?? DEFAULT_SHIPPING_RATE;
  }

  /**
   * Prices an order: items, shipping and the Pix discount (applied to the items only).
   *
   * @param subtotal - Sum of the items.
   * @param zipCode - Destination CEP.
   * @param paymentMethod - Chosen payment method.
   */
  price(subtotal: Money, zipCode: string, paymentMethod: PaymentMethod): OrderPricing {
    const shippingCost = this.calculateShipping(subtotal, zipCode);
    const discount =
      paymentMethod === 'PIX' ? subtotal.percentage(PIX_DISCOUNT_PERCENT) : Money.ZERO;
    const total = subtotal.subtract(discount).add(shippingCost);

    return { subtotal, shippingCost, discount, total };
  }

  /** Price of an item paid with Pix (the Pix discount applied). */
  pixPriceOf(price: Money): Money {
    return price.subtract(price.percentage(PIX_DISCOUNT_PERCENT));
  }

  /** Largest number of installments allowed for a total (each one at least the minimum value). */
  maxInstallmentsFor(total: Money): number {
    const byMinimumValue = Math.floor(total.cents / MIN_INSTALLMENT_VALUE.cents);
    return Math.max(1, Math.min(MAX_INSTALLMENTS, byMinimumValue));
  }

  assertValidInstallments(total: Money, installments: number) {
    const maxInstallments = this.maxInstallmentsFor(total);
    const isWithinRange = installments >= 1 && installments <= maxInstallments;

    if (Number.isInteger(installments) && isWithinRange) return;

    throw CustomError.badRequest(
      'INVALID_INSTALLMENTS',
      `Parcelamento disponível de 1 a ${maxInstallments}x para este valor`,
    );
  }
}
