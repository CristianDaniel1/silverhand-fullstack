import { OrderItemEntity } from '../../domain/orders/entities/order-item.entity.ts';
import { OrderEntity } from '../../domain/orders/entities/order.entity.ts';
import { PaymentEntity } from '../../domain/payments/entities/payment.entity.ts';
import type { OrderRow, PaymentRow } from '../interfaces/prisma-rows.interface.ts';
import { MoneyMapper } from './money.mapper.ts';

export class OrderMapper {
  static toEntity(row: OrderRow): OrderEntity {
    return new OrderEntity({
      id: row.id,
      userId: row.userId,
      status: row.status,
      items: row.items.map(
        (orderItem) =>
          new OrderItemEntity({
            id: orderItem.id,
            instrumentId: orderItem.instrumentId,
            instrumentName: orderItem.instrumentName,
            instrumentImage: orderItem.instrumentImage,
            unitPrice: MoneyMapper.fromDecimal(orderItem.unitPrice),
            quantity: orderItem.quantity,
          }),
      ),
      subtotal: MoneyMapper.fromDecimal(row.subtotal),
      shippingCost: MoneyMapper.fromDecimal(row.shippingCost),
      discount: MoneyMapper.fromDecimal(row.discount),
      total: MoneyMapper.fromDecimal(row.total),
      shipping: {
        recipientName: row.recipientName,
        zipCode: row.shippingZipCode,
        address: row.shippingAddress,
      },
      payment: row.payment ? OrderMapper.toPayment(row.payment) : null,
      orderedAt: row.orderedAt,
      updatedAt: row.updatedAt,
    });
  }

  private static toPayment(row: PaymentRow): PaymentEntity {
    return new PaymentEntity({
      id: row.id,
      method: row.method,
      status: row.status,
      amount: MoneyMapper.fromDecimal(row.amount),
      installments: row.installments,
      pixCode: row.pixCode,
      cardLast4: row.cardLast4,
      providerRef: row.providerRef,
      paidAt: row.paidAt,
    });
  }
}
