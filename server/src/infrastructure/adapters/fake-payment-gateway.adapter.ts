import { randomUUID } from 'node:crypto';
import type { CardChargeRequest } from '../../application/ports/interfaces/card-charge-request.interface.ts';
import type { CardCharge } from '../../application/ports/interfaces/card-charge.interface.ts';
import type { PixCharge } from '../../application/ports/interfaces/pix-charge.interface.ts';
import type { PaymentGateway } from '../../application/ports/payment-gateway.port.ts';
import type { Money } from '../../domain/shared/value-objects/money.value-object.ts';
import { DECLINED_TEST_CARD } from '../constants/fake-payment.constants.ts';

/**
 * Simulated payment provider. Pix charges wait for a manual confirmation; cards are
 * approved when valid, except the published declined test card.
 */
export class FakePaymentGatewayAdapter implements PaymentGateway {
  /** Luhn checksum, the same validation real card forms perform. */
  private static isValidCardNumber(digits: string): boolean {
    if (digits.length < 13 || digits.length > 19) return false;

    const sum = [...digits].reverse().reduce((total, digit, index) => {
      const doubled = Number(digit) * (index % 2 ? 2 : 1);
      return total + (doubled > 9 ? doubled - 9 : doubled);
    }, 0);
    return sum % 10 === 0;
  }

  /** @param expiry - MM/YY; a card is valid until the end of its month. */
  private static isExpired(expiry: string, now: Date): boolean {
    const [month, year] = expiry.split('/').map(Number);
    if (!month || year === undefined) return true;

    const firstInvalidDay = new Date(2000 + year, month, 1);
    return firstInvalidDay <= now;
  }

  async createPixCharge(orderId: string, amount: Money): Promise<PixCharge> {
    const amountField = amount.toDecimal().toFixed(2);
    return {
      providerRef: `pix_${randomUUID()}`,
      pixCode: `00020126580014BR.GOV.BCB.PIX0136${orderId}5204000053039865406${amountField}5802BR5910SILVERHAND6009SAO PAULO6304FAKE`,
    };
  }

  async chargeCard({ card }: CardChargeRequest): Promise<CardCharge> {
    const digits = card.number.replace(/\D/g, '');
    const providerRef = `card_${randomUUID()}`;
    const last4 = digits.slice(-4);
    const declined = (declineReason: string): CardCharge => ({
      providerRef,
      isApproved: false,
      last4,
      declineReason,
    });

    if (!FakePaymentGatewayAdapter.isValidCardNumber(digits)) {
      return declined('Número de cartão inválido');
    }
    if (FakePaymentGatewayAdapter.isExpired(card.expiry, new Date())) {
      return declined('Cartão vencido');
    }
    if (digits === DECLINED_TEST_CARD) return declined('Pagamento recusado pelo banco');

    return { providerRef, isApproved: true, last4 };
  }

  async refund(): Promise<void> {
    // Nothing to do: no real money was moved.
  }
}
