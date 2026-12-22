import {
  FREE_SHIPPING_FROM,
  MAX_INSTALLMENTS,
  PIX_DISCOUNT_PERCENT,
} from '@/shared/constants/store-policy.constants';
import type { DemoPaymentMethod } from '../interfaces/demo-db.interface';
import { percentOf, toCents, toReais } from './money.rules';

// Simplified copy of the API's OrderPricingService (server/src/domain/orders). The API is
// the source of truth; keep these numbers in step with server pricing.constants.ts.

const MIN_INSTALLMENT_CENTS = 100_00;
const DEFAULT_SHIPPING_CENTS = 99_90;
const SHIPPING_BY_REGION: { regionDigits: string; cents: number }[] = [
  { regionDigits: '01234', cents: 59_90 },
  { regionDigits: '89', cents: 79_90 },
];

export interface DemoPricing {
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
}

const shippingCents = (subtotalCents: number, zipCode: string) => {
  if (subtotalCents >= toCents(FREE_SHIPPING_FROM)) return 0;
  const region = SHIPPING_BY_REGION.find((rate) => rate.regionDigits.includes(zipCode.charAt(0)));
  return region?.cents ?? DEFAULT_SHIPPING_CENTS;
};

/** Shipping, Pix discount (on the items only) and total of an order, in reais. */
export const priceOrder = (
  subtotal: number,
  zipCode: string,
  paymentMethod: DemoPaymentMethod,
): DemoPricing => {
  const subtotalCents = toCents(subtotal);
  const shipping = shippingCents(subtotalCents, zipCode);
  const discount = paymentMethod === 'PIX' ? percentOf(subtotalCents, PIX_DISCOUNT_PERCENT) : 0;

  return {
    subtotal: toReais(subtotalCents),
    shippingCost: toReais(shipping),
    discount: toReais(discount),
    total: toReais(subtotalCents - discount + shipping),
  };
};

/** Card installments for an amount: up to the store's maximum, each of at least R$ 100. */
export const maxInstallmentsFor = (amount: number) => {
  const byMinimumValue = Math.floor(toCents(amount) / MIN_INSTALLMENT_CENTS);
  return Math.max(1, Math.min(MAX_INSTALLMENTS, byMinimumValue));
};

export const pixPriceOf = (price: number) => {
  const cents = toCents(price);
  return toReais(cents - percentOf(cents, PIX_DISCOUNT_PERCENT));
};
