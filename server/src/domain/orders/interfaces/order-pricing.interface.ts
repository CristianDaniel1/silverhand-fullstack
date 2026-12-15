import type { Money } from '../../shared/value-objects/money.value-object.ts';

export interface OrderPricing {
  subtotal: Money;
  shippingCost: Money;
  discount: Money;
  total: Money;
}
