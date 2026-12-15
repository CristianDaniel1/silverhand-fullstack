import type { ShippingDetails } from '../../../domain/orders/interfaces/shipping-details.interface.ts';
import type { PaymentMethod } from '../../../domain/payments/constants/payment.constants.ts';
import type { CardDetails } from '../../ports/interfaces/card-details.interface.ts';

export interface CreateOrderDto {
  paymentMethod: PaymentMethod;
  installments?: number;
  card?: CardDetails;
  /** Defaults to the name and address of the user's profile. */
  shipping?: Partial<ShippingDetails>;
}
