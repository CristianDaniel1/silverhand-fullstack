import type { PaymentMethod } from '../../../domain/payments/constants/payment.constants.ts';

export interface QuoteOrderDto {
  zipCode: string;
  paymentMethod: PaymentMethod;
}
