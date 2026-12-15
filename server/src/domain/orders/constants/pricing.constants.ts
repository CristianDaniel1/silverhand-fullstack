import { Money } from '../../shared/value-objects/money.value-object.ts';
import type { ShippingRate } from '../interfaces/shipping-rate.interface.ts';

/** Orders from this subtotal ship for free. */
export const FREE_SHIPPING_THRESHOLD = Money.fromDecimal(3000);

/** Discount for paying with Pix (instant, no card fees). */
export const PIX_DISCOUNT_PERCENT = 10;

/** Card payments can be split into up to this many interest-free installments. */
export const MAX_INSTALLMENTS = 10;

/** Smallest installment value accepted on cards. */
export const MIN_INSTALLMENT_VALUE = Money.fromDecimal(100);

/** Flat shipping rate by region, from the first digit of the CEP. */
export const SHIPPING_RATES: readonly ShippingRate[] = [
  { region: 'Sudeste', regionDigits: '01234', rate: Money.fromDecimal(59.9) },
  { region: 'Sul', regionDigits: '89', rate: Money.fromDecimal(79.9) },
];

/** Shipping rate for regions without a specific rate. */
export const DEFAULT_SHIPPING_RATE = Money.fromDecimal(99.9);
