import type { PaymentMethod } from '../../payments/constants/payment.constants.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { OrderPricing } from './order-pricing.interface.ts';
import type { OrderItemProps } from './order-item-props.interface.ts';
import type { ShippingDetails } from './shipping-details.interface.ts';

export type NewOrderItem = Omit<OrderItemProps, 'id'>;

export interface NewOrderPayment {
  method: PaymentMethod;
  amount: Money;
  installments: number;
}

export interface NewOrder extends OrderPricing {
  userId: string;
  items: NewOrderItem[];
  shipping: ShippingDetails;
  payment: NewOrderPayment;
}
