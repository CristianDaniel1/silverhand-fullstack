import {
  ORDER_STATUSES,
  type OrderStatus,
} from '../../domain/orders/constants/order-status.constants.ts';
import type { OrderEntity } from '../../domain/orders/entities/order.entity.ts';
import type { NewOrder } from '../../domain/orders/interfaces/new-order.interface.ts';
import type { OrderFilters } from '../../domain/orders/interfaces/order-filters.interface.ts';
import type { OrderRepository } from '../../domain/orders/repositories/order.repository.ts';
import type { PaymentUpdate } from '../../domain/payments/interfaces/payment-update.interface.ts';
import type { Page } from '../../domain/shared/interfaces/page.interface.ts';
import { Money } from '../../domain/shared/value-objects/money.value-object.ts';
import type { PrismaDb } from '../../data/postgres/index.ts';
import { ORDER_INCLUDE } from '../constants/prisma-includes.constants.ts';
import { MoneyMapper } from '../mappers/money.mapper.ts';
import { OrderMapper } from '../mappers/order.mapper.ts';

export class OrderRepositoryImpl implements OrderRepository {
  constructor(private readonly db: PrismaDb) {}

  async create(order: NewOrder): Promise<OrderEntity> {
    const row = await this.db.order.create({
      data: {
        userId: order.userId,
        subtotal: MoneyMapper.toDecimalString(order.subtotal),
        shippingCost: MoneyMapper.toDecimalString(order.shippingCost),
        discount: MoneyMapper.toDecimalString(order.discount),
        total: MoneyMapper.toDecimalString(order.total),
        recipientName: order.shipping.recipientName,
        shippingZipCode: order.shipping.zipCode,
        shippingAddress: order.shipping.address,
        items: {
          create: order.items.map((orderItem) => ({
            instrumentId: orderItem.instrumentId,
            instrumentName: orderItem.instrumentName,
            instrumentImage: orderItem.instrumentImage,
            unitPrice: MoneyMapper.toDecimalString(orderItem.unitPrice),
            quantity: orderItem.quantity,
          })),
        },
        payment: {
          create: {
            method: order.payment.method,
            amount: MoneyMapper.toDecimalString(order.payment.amount),
            installments: order.payment.installments,
          },
        },
      },
      include: ORDER_INCLUDE,
    });
    return OrderMapper.toEntity(row);
  }

  async findById(id: string): Promise<OrderEntity | null> {
    const row = await this.db.order.findUnique({ where: { id }, include: ORDER_INCLUDE });
    return row && OrderMapper.toEntity(row);
  }

  async findByIdForUpdate(id: string): Promise<OrderEntity | null> {
    await this.db.$queryRaw`SELECT id FROM orders WHERE id = ${id}::uuid FOR UPDATE`;
    return this.findById(id);
  }

  async findIdsAwaitingPaymentSince(placedBefore: Date, limit: number): Promise<string[]> {
    const rows = await this.db.order.findMany({
      where: { status: 'PENDING_PAYMENT', orderedAt: { lt: placedBefore } },
      select: { id: true },
      orderBy: { orderedAt: 'asc' },
      take: limit,
    });
    return rows.map((row) => row.id);
  }

  async findMany(filters: OrderFilters): Promise<Page<OrderEntity>> {
    const where = {
      ...(filters.status && { status: filters.status }),
      ...(filters.userId && { userId: filters.userId }),
    };
    const [rows, total] = await Promise.all([
      this.db.order.findMany({
        where,
        include: ORDER_INCLUDE,
        orderBy: [{ orderedAt: 'desc' }, { id: 'asc' }],
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
      }),
      this.db.order.count({ where }),
    ]);
    return { items: rows.map((row) => OrderMapper.toEntity(row)), total };
  }

  async countByStatus(): Promise<Record<OrderStatus, number>> {
    const groups = await this.db.order.groupBy({ by: ['status'], _count: { _all: true } });
    const counts = Object.fromEntries(ORDER_STATUSES.map((status) => [status, 0])) as Record<
      OrderStatus,
      number
    >;

    for (const group of groups) counts[group.status] = group._count._all;
    return counts;
  }

  async sumTotals(statuses: readonly OrderStatus[]): Promise<Money> {
    const { _sum: sum } = await this.db.order.aggregate({
      where: { status: { in: [...statuses] } },
      _sum: { total: true },
    });
    return sum.total ? MoneyMapper.fromDecimal(sum.total) : Money.ZERO;
  }

  async hasPurchased(
    userId: string,
    instrumentId: number,
    statuses: readonly OrderStatus[],
  ): Promise<boolean> {
    const order = await this.db.order.findFirst({
      where: { userId, status: { in: [...statuses] }, items: { some: { instrumentId } } },
      select: { id: true },
    });
    return order !== null;
  }

  async updateStatus(id: string, status: OrderStatus): Promise<OrderEntity> {
    const row = await this.db.order.update({
      where: { id },
      data: { status },
      include: ORDER_INCLUDE,
    });
    return OrderMapper.toEntity(row);
  }

  async updatePayment(orderId: string, update: PaymentUpdate): Promise<OrderEntity> {
    await this.db.payment.update({ where: { orderId }, data: update });
    const row = await this.db.order.findUniqueOrThrow({
      where: { id: orderId },
      include: ORDER_INCLUDE,
    });
    return OrderMapper.toEntity(row);
  }
}
