import { z } from 'zod';
import { PaginationQuerySchema } from '../../shared/schemas/pagination.validator.ts';

export const GetUsersQuerySchema = PaginationQuerySchema.extend({
  search: z.string().trim().optional(),
});
