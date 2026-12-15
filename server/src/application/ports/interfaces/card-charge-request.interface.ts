import type { Money } from '../../../domain/shared/value-objects/money.value-object.ts';
import type { CardDetails } from './card-details.interface.ts';

export interface CardChargeRequest {
  orderId: string;
  amount: Money;
  installments: number;
  card: CardDetails;
}
