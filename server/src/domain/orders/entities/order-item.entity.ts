import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { OrderItemProps } from '../interfaces/order-item-props.interface.ts';

/** A line of an order, frozen at checkout time (later price or name changes do not affect it). */
export class OrderItemEntity {
  public readonly id: number;
  public readonly instrumentId: number;
  public readonly instrumentName: string;
  public readonly instrumentImage: string | null;
  public readonly unitPrice: Money;
  public readonly quantity: number;

  constructor(props: OrderItemProps) {
    this.id = props.id;
    this.instrumentId = props.instrumentId;
    this.instrumentName = props.instrumentName;
    this.instrumentImage = props.instrumentImage;
    this.unitPrice = props.unitPrice;
    this.quantity = props.quantity;
  }

  get total(): Money {
    return this.unitPrice.multiply(this.quantity);
  }
}
