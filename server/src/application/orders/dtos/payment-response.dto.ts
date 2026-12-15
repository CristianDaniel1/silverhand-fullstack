import type {
  PaymentMethod,
  PaymentStatus,
} from '../../../domain/payments/constants/payment.constants.ts';
import type { PaymentEntity } from '../../../domain/payments/entities/payment.entity.ts';

export class PaymentResponseDto {
  private constructor(
    public readonly method: PaymentMethod,
    public readonly status: PaymentStatus,
    public readonly amount: number,
    public readonly installments: number,
    /** Simulated Pix "copia e cola" code. */
    public readonly pixCode: string | null,
    public readonly cardLast4: string | null,
    public readonly paidAt: string | null,
  ) {}

  static fromEntity(payment: PaymentEntity): PaymentResponseDto {
    return new PaymentResponseDto(
      payment.method,
      payment.status,
      payment.amount.toDecimal(),
      payment.installments,
      payment.pixCode,
      payment.cardLast4,
      payment.paidAt?.toISOString() ?? null,
    );
  }
}
