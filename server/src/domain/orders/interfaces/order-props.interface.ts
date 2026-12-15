import type { PaymentEntity } from '../../payments/entities/payment.entity.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { OrderStatus } from '../constants/order-status.constants.ts';
import type { OrderItemEntity } from '../entities/order-item.entity.ts';
import type { ShippingDetails } from './shipping-details.interface.ts';

export interface OrderProps {
  id: string;
  userId: string;
  status: OrderStatus;
  items: OrderItemEntity[];
  subtotal: Money;
  shippingCost: Money;
  discount: Money;
  total: Money;
  shipping: ShippingDetails;
  payment: PaymentEntity | null;
  orderedAt: Date;
  updatedAt: Date;
}
