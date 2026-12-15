import type { Money } from '../../shared/value-objects/money.value-object.ts';

export interface ShippingRate {
  region: string;
  /** First CEP digits served by this rate. */
  regionDigits: string;
  rate: Money;
}
