import { z } from 'zod';
import { ORDER_STATUSES } from '../../../domain/orders/constants/order-status.constants.ts';
import { PaginationQuerySchema } from '../../shared/schemas/pagination.validator.ts';

export const GetOrdersQuerySchema = PaginationQuerySchema.extend({
  status: z.enum(ORDER_STATUSES).optional(),
});
