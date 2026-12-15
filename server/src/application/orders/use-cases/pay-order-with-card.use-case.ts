import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { OrderPricingService } from '../../../domain/orders/services/order-pricing.service.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { PayWithCardDto } from '../dtos/pay-with-card.dto.ts';
import type { OrderPaymentService } from '../services/order-payment.service.ts';

export interface PayOrderWithCardUseCase {
  execute(actor: UserEntity, orderId: string, dto: PayWithCardDto): Promise<OrderEntity>;
}

/** Charges a card for a pending order, such as a retry after a declined card. */
export class PayOrderWithCard implements PayOrderWithCardUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly pricingService: OrderPricingService,
    private readonly paymentService: OrderPaymentService,
  ) {}

  async execute(
    actor: UserEntity,
    orderId: string,
    { card, installments }: PayWithCardDto,
  ): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
    order.assertAccessibleBy(actor);

    if (!order.isAwaitingPayment || order.payment?.method !== 'CARD') {
      throw CustomError.businessRule(
        'PAYMENT_NOT_PENDING',
        'Este pedido não aguarda pagamento com cartão',
      );
    }
    this.pricingService.assertValidInstallments(order.total, installments);

    return this.paymentService.chargeCard(order, card, installments);
  }
}
