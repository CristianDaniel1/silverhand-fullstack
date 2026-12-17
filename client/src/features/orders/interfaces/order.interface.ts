import type { OrderStatus } from '@/shared/interfaces/order-status.interface';

export type { OrderStatus };

export type PaymentMethod = 'PIX' | 'CARD';

export type PaymentStatus = 'PENDING' | 'APPROVED' | 'DECLINED' | 'REFUNDED' | 'CANCELED';

/** A line of an order, frozen at checkout time. */
export interface OrderItem {
  id: number;
  instrumentId: number;
  instrumentName: string;
  instrumentImage: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderShipping {
  recipientName: string;
  zipCode: string;
  address: string;
}

export interface OrderPayment {
  method: PaymentMethod;
  status: PaymentStatus;
  amount: number;
  installments: number;
  /** Simulated Pix "copia e cola" code. */
  pixCode: string | null;
  cardLast4: string | null;
  paidAt: string | null;
}

export interface Order {
  id: string;
  userId: string;
  status: OrderStatus;
  /** Statuses the order can move to next, as the API allows (empty when final). */
  nextStatuses: OrderStatus[];
  orderedAt: string;
  updatedAt: string;
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  shipping: OrderShipping;
  payment: OrderPayment | null;
  items: OrderItem[];
}
