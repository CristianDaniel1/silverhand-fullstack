import type { PaymentEntity } from '../../payments/entities/payment.entity.ts';
import { CustomError } from '../../shared/errors/custom.error.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type { UserEntity } from '../../users/entities/user.entity.ts';
import {
  ORDER_TRANSITIONS,
  STOCK_RELEASING_STATUSES,
  type OrderStatus,
} from '../constants/order-status.constants.ts';
import type { OrderProps } from '../interfaces/order-props.interface.ts';
import type { ShippingDetails } from '../interfaces/shipping-details.interface.ts';
import type { OrderItemEntity } from './order-item.entity.ts';

export class OrderEntity {
  public readonly id: string;
  public readonly userId: string;
  public readonly status: OrderStatus;
  public readonly items: OrderItemEntity[];
  public readonly subtotal: Money;
  public readonly shippingCost: Money;
  public readonly discount: Money;
  public readonly total: Money;
  public readonly shipping: ShippingDetails;
  public readonly payment: PaymentEntity | null;
  public readonly orderedAt: Date;
  public readonly updatedAt: Date;

  constructor(props: OrderProps) {
    this.id = props.id;
    this.userId = props.userId;
    this.status = props.status;
    this.items = props.items;
    this.subtotal = props.subtotal;
    this.shippingCost = props.shippingCost;
    this.discount = props.discount;
    this.total = props.total;
    this.shipping = props.shipping;
    this.payment = props.payment;
    this.orderedAt = props.orderedAt;
    this.updatedAt = props.updatedAt;
  }

  static canTransition(from: OrderStatus, to: OrderStatus): boolean {
    return ORDER_TRANSITIONS[from].includes(to);
  }

  /** Whether moving to `status` puts the reserved stock back on the shelf. */
  static releasesStock(status: OrderStatus): boolean {
    return STOCK_RELEASING_STATUSES.includes(status);
  }

  /** Statuses this order can move to next. */
  get nextStatuses(): readonly OrderStatus[] {
    return ORDER_TRANSITIONS[this.status];
  }

  get isAwaitingPayment(): boolean {
    return this.status === 'PENDING_PAYMENT';
  }

  assertCanTransitionTo(status: OrderStatus) {
    if (OrderEntity.canTransition(this.status, status)) return;

    throw CustomError.businessRule(
      'INVALID_ORDER_TRANSITION',
      `Um pedido com status ${this.status} não pode passar para ${status}`,
    );
  }

  /** Orders are visible to their owner and to admins; others get a 404, not a hint. */
  assertAccessibleBy(user: UserEntity) {
    if (this.userId === user.id || user.isAdmin) return;
    throw CustomError.notFound('ORDER_NOT_FOUND', 'Pedido não encontrado');
  }
}
