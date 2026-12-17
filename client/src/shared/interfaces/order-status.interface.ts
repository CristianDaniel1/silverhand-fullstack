/** Life cycle of an order, as the API sends it. Shared by the orders and the admin dashboard. */
export type OrderStatus =
  'PENDING_PAYMENT' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELED' | 'REFUNDED';
