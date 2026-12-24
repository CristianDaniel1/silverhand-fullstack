import type { PaymentUpdate } from '../../payments/interfaces/payment-update.interface.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { Page } from '../../shared/interfaces/page.interface.ts';
import type { OrderStatus } from '../constants/order-status.constants.ts';
import type { OrderEntity } from '../entities/order.entity.ts';
import type { NewOrder } from '../interfaces/new-order.interface.ts';
import type { OrderFilters } from '../interfaces/order-filters.interface.ts';

export abstract class OrderRepository {
  abstract create(order: NewOrder): Promise<OrderEntity>;
  abstract findById(id: string): Promise<OrderEntity | null>;
  /** Like findById, but locks the order until the transaction ends. Only for units of work. */
  abstract findByIdForUpdate(id: string): Promise<OrderEntity | null>;
  /** Ids of the orders still awaiting payment that were placed before a date, oldest first. */
  abstract findIdsAwaitingPaymentSince(placedBefore: Date, limit: number): Promise<string[]>;
  abstract findMany(filters: OrderFilters): Promise<Page<OrderEntity>>;
  /** How many orders are in each status (statuses without orders count 0). */
  abstract countByStatus(): Promise<Record<OrderStatus, number>>;
  /** Sum of the totals of the orders in the given statuses. */
  abstract sumTotals(statuses: readonly OrderStatus[]): Promise<Money>;
  /** Whether the user has an order in one of the statuses that contains the instrument. */
  abstract hasPurchased(
    userId: string,
    instrumentId: number,
    statuses: readonly OrderStatus[],
  ): Promise<boolean>;
  abstract updateStatus(id: string, status: OrderStatus): Promise<OrderEntity>;
  abstract updatePayment(orderId: string, update: PaymentUpdate): Promise<OrderEntity>;
}
