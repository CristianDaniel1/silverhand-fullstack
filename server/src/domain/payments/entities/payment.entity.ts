import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { PaymentMethod, PaymentStatus } from '../constants/payment.constants.ts';
import type { PaymentProps } from '../interfaces/payment-props.interface.ts';

/** Payment of an order. Card data is never stored: only the last four digits. */
export class PaymentEntity {
  public readonly id: string;
  public readonly method: PaymentMethod;
  public readonly status: PaymentStatus;
  public readonly amount: Money;
  public readonly installments: number;
  public readonly pixCode: string | null;
  public readonly cardLast4: string | null;
  public readonly providerRef: string | null;
  public readonly paidAt: Date | null;

  constructor(props: PaymentProps) {
    this.id = props.id;
    this.method = props.method;
    this.status = props.status;
    this.amount = props.amount;
    this.installments = props.installments;
    this.pixCode = props.pixCode;
    this.cardLast4 = props.cardLast4;
    this.providerRef = props.providerRef;
    this.paidAt = props.paidAt;
  }

  get isPendingPix(): boolean {
    return this.method === 'PIX' && this.status === 'PENDING';
  }
}
