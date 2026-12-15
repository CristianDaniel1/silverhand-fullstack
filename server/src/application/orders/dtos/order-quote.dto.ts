import type { OrderPricing } from '../../../domain/orders/interfaces/order-pricing.interface.ts';

export interface OrderQuoteDto extends OrderPricing {
  maxInstallments: number;
}
