import { http } from '@/shared/lib/http';
import type { Page } from '@/shared/interfaces/page.interface';
import type { OrderQuote, OrderQuoteParams } from '../interfaces/order-quote.interface';
import type { Order, PaymentMethod } from '../interfaces/order.interface';
import { ORDERS_PAGE_SIZE } from '../constants/orders.constants';

export const fetchMyOrders = async (): Promise<Order[]> => {
  const response = await http.get<Page<Order>>('orders/mine', {
    params: { limit: ORDERS_PAGE_SIZE },
  });
  return response.data.items;
};

export const fetchAllOrders = async (): Promise<Order[]> => {
  const response = await http.get<Page<Order>>('orders', { params: { limit: ORDERS_PAGE_SIZE } });
  return response.data.items;
};

/** Places an order with the cart content, shipped to the address of the user's profile. */
export const createOrder = async (paymentMethod: PaymentMethod): Promise<Order> => {
  const response = await http.post<Order>('orders', { paymentMethod });
  return response.data;
};

/** Prices the current cart (shipping, Pix discount and total) as the API will charge it. */
export const fetchOrderQuote = async (
  params: OrderQuoteParams,
  signal?: AbortSignal,
): Promise<OrderQuote> => {
  const response = await http.get<OrderQuote>('orders/quote', { params, signal });
  return response.data;
};
