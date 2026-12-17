import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import type { Money } from '../../../domain/shared/value-objects/money.value-object.ts';

/** What the admin sees first: where the orders stand, the money and what needs restocking. */
export interface AdminSummary {
  ordersByStatus: Record<OrderStatus, number>;
  revenue: Money;
  lowStock: InstrumentEntity[];
}
