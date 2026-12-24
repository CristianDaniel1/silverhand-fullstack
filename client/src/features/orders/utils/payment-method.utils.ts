import { PAYMENT_METHOD_LABELS } from '../data/payment-labels.data';
import type { PaymentMethod } from '../interfaces/order.interface';

/** Narrows untrusted text (such as a radio value) to a payment method. */
export const isPaymentMethod = (value: string): value is PaymentMethod =>
  Object.hasOwn(PAYMENT_METHOD_LABELS, value);
