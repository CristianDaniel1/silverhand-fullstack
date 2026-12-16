import type { OrderShipping, PaymentMethod } from './order.interface';

/** Test card typed at checkout. It only lives in the form state and in this request. */
export interface CardDetails {
  number: string;
  holderName: string;
  /** "MM/AA". */
  expiry: string;
  cvv: string;
}

export interface CreateOrderBody {
  paymentMethod: PaymentMethod;
  shipping: OrderShipping;
  card?: CardDetails;
  installments?: number;
}

export interface PayWithCardParams {
  orderId: string;
  card: CardDetails;
  installments: number;
}
