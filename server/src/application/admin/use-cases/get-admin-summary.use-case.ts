import { LOW_STOCK_THRESHOLD } from '../../../domain/instruments/constants/instrument.constants.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { REVENUE_STATUSES } from '../../../domain/orders/constants/order-status.constants.ts';
import type { OrderRepository } from '../../../domain/orders/repositories/order.repository.ts';
import type { AdminSummary } from '../interfaces/admin-summary.interface.ts';

const LOW_STOCK_LIMIT = 8;

export interface GetAdminSummaryUseCase {
  execute(): Promise<AdminSummary>;
}

/** Overview of the store for the admin dashboard. */
export class GetAdminSummary implements GetAdminSummaryUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly instrumentRepository: InstrumentRepository,
  ) {}

  async execute(): Promise<AdminSummary> {
    const [ordersByStatus, revenue, lowStock] = await Promise.all([
      this.orderRepository.countByStatus(),
      this.orderRepository.sumTotals(REVENUE_STATUSES),
      this.instrumentRepository.findLowStock(LOW_STOCK_THRESHOLD, LOW_STOCK_LIMIT),
    ]);

    return { ordersByStatus, revenue, lowStock };
  }
}
