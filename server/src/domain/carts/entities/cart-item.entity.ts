import type { InstrumentEntity } from '../../instruments/entities/instrument.entity.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';

/** A line of the cart: an instrument and how many units of it. */
export class CartItemEntity {
  constructor(
    public readonly instrument: InstrumentEntity,
    public quantity: number,
    /** Undefined until the item is persisted. */
    public readonly id?: number,
  ) {}

  get total(): Money {
    return this.instrument.price.multiply(this.quantity);
  }

  withId(id: number): CartItemEntity {
    return new CartItemEntity(this.instrument, this.quantity, id);
  }
}
