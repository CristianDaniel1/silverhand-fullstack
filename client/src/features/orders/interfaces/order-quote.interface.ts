import type { PaymentMethod } from './order.interface';

/** Prices of the current cart, in reais, as the API will charge them. */
export interface OrderQuote {
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  maxInstallments: number;
}

export interface OrderQuoteParams {
  zipCode: string;
  paymentMethod: PaymentMethod;
}
