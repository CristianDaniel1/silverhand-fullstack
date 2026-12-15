import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { PaymentMethod, PaymentStatus } from '../constants/payment.constants.ts';

export interface PaymentProps {
  id: string;
  method: PaymentMethod;
  status: PaymentStatus;
  amount: Money;
  installments: number;
  pixCode: string | null;
  cardLast4: string | null;
  providerRef: string | null;
  paidAt: Date | null;
}
