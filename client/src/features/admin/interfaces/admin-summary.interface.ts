import type { Instrument } from '@/shared/interfaces/instrument.interface';
import type { OrderStatus } from '@/shared/interfaces/order-status.interface';

/** Overview of the store on the admin dashboard. */
export interface AdminSummary {
  ordersByStatus: Record<OrderStatus, number>;
  /** Paid, shipped and delivered orders, in reais. */
  revenue: number;
  /** Instruments for sale running out, lowest stock first. */
  lowStock: Instrument[];
}
