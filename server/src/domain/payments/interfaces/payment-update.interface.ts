import type { PaymentStatus } from '../constants/payment.constants.ts';

export interface PaymentUpdate {
  status: PaymentStatus;
  providerRef?: string | null;
  pixCode?: string | null;
  cardLast4?: string | null;
  installments?: number;
  paidAt?: Date | null;
}
