import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import type { OrderQuote, OrderQuoteParams } from '../interfaces/order-quote.interface';
import type { CreateOrderBody, PayWithCardParams } from '../interfaces/order-request.interface';
import type { Order } from '../interfaces/order.interface';
import type { Page } from '@/shared/interfaces/page.interface';
import type { StoreOrdersFilters } from '../interfaces/store-orders-filters.interface';
import type { UpdateOrderStatusParams } from '../interfaces/update-order-status-params.interface';
import { ADMIN_ORDERS_PAGE_SIZE, ORDERS_PAGE_SIZE } from '../constants/orders.constants';
import { OrderPageSchema, OrderQuoteSchema, OrderSchema } from '../schemas/order.response.schema';

export const fetchMyOrders = async (): Promise<Order[]> => {
  const response = await http.get<unknown>('orders/mine', {
    params: { limit: ORDERS_PAGE_SIZE },
  });
  return parseResponse(OrderPageSchema, response.data).items;
};

/** Orders of the whole store, newest first (admin). */
export const fetchStoreOrders = async (
  { status, page = 1, limit = ADMIN_ORDERS_PAGE_SIZE }: StoreOrdersFilters,
  signal?: AbortSignal,
): Promise<Page<Order>> => {
  const response = await http.get<unknown>('orders', { params: { status, page, limit }, signal });
  return parseResponse(OrderPageSchema, response.data);
};

/** Moves an order along its life cycle (admin); the API refuses transitions it does not allow. */
export const updateOrderStatus = async ({
  orderId,
  status,
}: UpdateOrderStatusParams): Promise<Order> => {
  const response = await http.patch<unknown>(`orders/${orderId}/status`, { status });
  return parseResponse(OrderSchema, response.data);
};

/** An order of the signed-in user (admins can read any order). */
export const fetchOrder = async (id: string, signal?: AbortSignal): Promise<Order> => {
  const response = await http.get<unknown>(`orders/${id}`, { signal });
  return parseResponse(OrderSchema, response.data);
};

/**
 * Places an order with the cart content. With a card, the payment is attempted right away
 * and the order comes back paid or with the payment declined.
 */
export const createOrder = async (body: CreateOrderBody): Promise<Order> => {
  const response = await http.post<unknown>('orders', body);
  return parseResponse(OrderSchema, response.data);
};

/** Simulates the bank confirming the Pix payment (there is no real Pix in this store). */
export const confirmPixPayment = async (orderId: string): Promise<Order> => {
  const response = await http.post<unknown>(`orders/${orderId}/payment/pix/confirm`);
  return parseResponse(OrderSchema, response.data);
};

/** Pays a pending order with another (test) card. */
export const payOrderWithCard = async ({
  orderId,
  card,
  installments,
}: PayWithCardParams): Promise<Order> => {
  const response = await http.post<unknown>(`orders/${orderId}/payment/card`, {
    card,
    installments,
  });
  return parseResponse(OrderSchema, response.data);
};

/** Cancels an order still waiting for payment; the API puts the items back in stock. */
export const cancelOrder = async (orderId: string): Promise<Order> => {
  const response = await http.post<unknown>(`orders/${orderId}/cancel`);
  return parseResponse(OrderSchema, response.data);
};

/** Prices the current cart (shipping, Pix discount and total) as the API will charge it. */
export const fetchOrderQuote = async (
  params: OrderQuoteParams,
  signal?: AbortSignal,
): Promise<OrderQuote> => {
  const response = await http.get<unknown>('orders/quote', { params, signal });
  return parseResponse(OrderQuoteSchema, response.data);
};
