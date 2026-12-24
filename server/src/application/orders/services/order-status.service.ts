import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import { OrderEntity } from '../../../domain/orders/entities/order.entity.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { TransactionalRepositories } from '../../ports/interfaces/transactional-repositories.interface.ts';
import type { PaymentGateway } from '../../ports/payment-gateway.port.ts';
import type { UnitOfWork } from '../../ports/unit-of-work.port.ts';
import { PAYMENT_STATUS_BY_ORDER_STATUS } from '../constants/order.constants.ts';
import { sortByInstrument } from '../utils/sort-by-instrument.util.ts';

/** Moves an order along its life cycle, keeping stock and payment consistent. */
export class OrderStatusService {
  constructor(
    private readonly paymentGateway: PaymentGateway,
    private readonly unitOfWork: UnitOfWork,
    private readonly clock: Clock,
  ) {}

  /**
   * Checks and applies the change with the order locked, so simultaneous changes run one after
   * the other. The refund comes last: if the gateway fails, nothing is saved.
   */
  changeStatus(orderId: string, status: OrderStatus): Promise<OrderEntity> {
    return this.unitOfWork.run(async (repositories) => {
      const order = await repositories.orderRepository.findByIdForUpdate(orderId);
      if (!order) throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
      order.assertCanTransitionTo(status);

      if (OrderEntity.releasesStock(status)) await this.releaseStock(order, repositories);

      const paymentStatus = PAYMENT_STATUS_BY_ORDER_STATUS[status];
      if (paymentStatus && order.payment) {
        const paidAt = paymentStatus === 'APPROVED' ? this.clock.now() : undefined;
        await repositories.orderRepository.updatePayment(order.id, {
          status: paymentStatus,
          paidAt,
        });
      }

      const updatedOrder = await repositories.orderRepository.updateStatus(order.id, status);

      if (status === 'REFUNDED' && order.payment?.providerRef) {
        await this.paymentGateway.refund(order.payment.providerRef);
      }
      return updatedOrder;
    });
  }

  private async releaseStock(
    order: OrderEntity,
    { instrumentRepository }: TransactionalRepositories,
  ) {
    for (const orderItem of sortByInstrument(order.items)) {
      await instrumentRepository.incrementStock(orderItem.instrumentId, orderItem.quantity);
    }
  }
}
