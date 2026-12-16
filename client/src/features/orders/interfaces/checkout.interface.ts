import type { CardDetails } from './order-request.interface';
import type { PaymentMethod } from './order.interface';

/** Steps of the checkout, as written in the URL (?passo=). */
export type CheckoutStepId = 'entrega' | 'pagamento' | 'revisao';

export interface CheckoutStep {
  id: CheckoutStepId;
  label: string;
}

/** Payment chosen in the second step. The card exists only in memory. */
export interface CheckoutPayment {
  method: PaymentMethod;
  card?: CardDetails;
  installments: number;
}
