import { http, HttpResponse } from 'msw';
import type { OrderStatus } from '@/shared/interfaces/order-status.interface';
import { getDb } from '../db/demo-db';
import { toCents, toReais } from '../rules/money.rules';
import { REVENUE_STATUSES } from '../rules/order-status.rules';
import { apiPath } from '../utils/api-url.utils';
import { toInstrumentResponse } from '../utils/mappers.utils';
import { requireAdmin } from '../utils/session.utils';

/** Same values as the API's LOW_STOCK_THRESHOLD and GetAdminSummary. */
const LOW_STOCK_THRESHOLD = 3;
const LOW_STOCK_LIMIT = 8;

export const adminHandlers = [
  http.get(apiPath('/admin/summary'), () => {
    requireAdmin();
    const { orders, instruments } = getDb();

    const ordersByStatus: Record<OrderStatus, number> = {
      PENDING_PAYMENT: 0,
      PAID: 0,
      SHIPPED: 0,
      DELIVERED: 0,
      CANCELED: 0,
      REFUNDED: 0,
    };
    for (const order of orders) ordersByStatus[order.status] += 1;

    const revenueCents = orders
      .filter((order) => REVENUE_STATUSES.includes(order.status))
      .reduce((total, order) => total + toCents(order.total), 0);

    const lowStock = instruments
      .filter(
        (instrument) => instrument.archivedAt === null && instrument.stock <= LOW_STOCK_THRESHOLD,
      )
      .sort((first, second) => first.stock - second.stock || first.name.localeCompare(second.name))
      .slice(0, LOW_STOCK_LIMIT)
      .map(toInstrumentResponse);

    return HttpResponse.json({ ordersByStatus, revenue: toReais(revenueCents), lowStock });
  }),
];
