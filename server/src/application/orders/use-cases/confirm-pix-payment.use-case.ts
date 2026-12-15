import type { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';

export interface ConfirmPixPaymentUseCase {
  execute(actor: UserEntity, orderId: string): Promise<OrderEntity>;
}

/** Simulates the provider notifying that a Pix was paid. */
export class ConfirmPixPayment implements ConfirmPixPaymentUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  async execute(actor: UserEntity, orderId: string): Promise<OrderEntity> {
    const order = await this.orderRepository.findById(orderId);
    if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
    order.assertAccessibleBy(actor);

    if (!order.payment?.isPendingPix) {
      throw CustomError.businessRule(
        'PAYMENT_NOT_PENDING',
        'Este pedido não tem um Pix aguardando pagamento',
      );
    }
    order.assertCanTransitionTo('PAID');

    return this.unitOfWork.run(async ({ orderRepository }) => {
      await orderRepository.updatePayment(order.id, {
        status: 'APPROVED',
        paidAt: this.clock.now(),
      });
      return orderRepository.updateStatus(order.id, 'PAID');
    });
  }
}
