import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { Clock } from '../../ports/clock.port.ts';
import type { ErrorReporter } from '../../ports/error-reporter.port.ts';
import { EXPIRED_ORDERS_BATCH_SIZE, PENDING_ORDER_TTL_MS } from '../constants/order.constants.ts';
import type { OrderStatusService } from '../services/order-status.service.ts';

export interface ExpirePendingOrdersUseCase {
  execute(): Promise<void>;
}

/** Cancels orders that were never paid, so they do not hold stock forever. */
export class ExpirePendingOrders implements ExpirePendingOrdersUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly statusService: OrderStatusService,
    private readonly errorReporter: ErrorReporter,
    private readonly clock: Clock,
  ) {}

  async execute(): Promise<void> {
    const placedBefore = new Date(this.clock.now().getTime() - PENDING_ORDER_TTL_MS);
    const orderIds = await this.orderRepository.findIdsAwaitingPaymentSince(
      placedBefore,
      EXPIRED_ORDERS_BATCH_SIZE,
    );

    for (const orderId of orderIds) await this.expire(orderId);
  }

  /** An order paid or canceled in the meantime is left alone; a failure does not stop the others. */
  private async expire(orderId: string): Promise<void> {
    try {
      await this.statusService.changeStatus(orderId, 'CANCELED');
    } catch (error) {
      if (error instanceof CustomError) return;
      this.errorReporter.report('orders: expire pending order', error);
    }
  }
}
