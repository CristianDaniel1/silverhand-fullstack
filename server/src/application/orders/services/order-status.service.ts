import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { TransactionalRepositories } from '../../ports/interfaces/transactional-repositories.interface.ts';
import type { PaymentGateway } from '../../ports/payment-gateway.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import { PAYMENT_STATUS_BY_ORDER_STATUS } from '../constants/order.constants.ts';

/** Moves an order along its life cycle, keeping stock and payment consistent. */
export class OrderStatusService {
  constructor(
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  async changeStatus(order: OrderEntity, status: OrderStatus): Promise<OrderEntity> {
    order.assertCanTransitionTo(status);

    if (status === 'REFUNDED' && order.payment?.providerRef) {
      await this.paymentGateway.refund(order.payment.providerRef);
    }

    return this.unitOfWork.run(async (repositories) => {
      if (OrderEntity.releasesStock(status)) await this.releaseStock(order, repositories);

      const paymentStatus = PAYMENT_STATUS_BY_ORDER_STATUS[status];
      if (paymentStatus && order.payment) {
        const paidAt = paymentStatus === 'APPROVED' ? this.clock.now() : undefined;
        await repositories.orderRepository.updatePayment(order.id, {
          status: paymentStatus,
          paidAt,
        });
      }

      return repositories.orderRepository.updateStatus(order.id, status);
    });
  }

  private async releaseStock(
    order: OrderEntity,
    { instrumentRepository }: TransactionalRepositories,
  ) {
    for (const orderItem of order.items) {
      await instrumentRepository.incrementStock(orderItem.instrumentId, orderItem.quantity);
    }
  }
}
