import type { Money } from '../../domain/shared/value-objects/money.value-object.ts';
import type { CardChargeRequest } from './interfaces/card-charge-request.interface.ts';
import type { CardCharge } from './interfaces/card-charge.interface.ts';
import type { PixCharge } from './interfaces/pix-charge.interface.ts';

/** External payment provider. The project uses a simulated implementation. */
export abstract class PaymentGateway {
  abstract createPixCharge(orderId: string, amount: Money): Promise<PixCharge>;
  abstract chargeCard(request: CardChargeRequest): Promise<CardCharge>;
  abstract refund(providerRef: string): Promise<void>;
}
