import { z } from 'zod';
import { ORDER_STATUSES } from '../../../domain/orders/constants/order-status.constants.ts';

export const UpdateOrderStatusSchema = z.object({ status: z.enum(ORDER_STATUSES) });
