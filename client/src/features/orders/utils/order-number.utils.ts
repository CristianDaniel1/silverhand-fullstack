import { ORDER_NUMBER_LENGTH } from '../constants/orders.constants';

/** Short, readable order number, such as "A1B2C3D4". */
export const orderNumber = (orderId: string): string =>
  orderId.replace(/-/g, '').slice(0, ORDER_NUMBER_LENGTH).toUpperCase();
