import { z } from 'zod';

export const PaginationSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().nonnegative().optional(),
    limit: z.coerce.number().int().nonnegative().optional(),
    category: z.enum(['guitarra', 'contrabaixo', 'violao']).optional(),
    stringNum: z.coerce.number().nonnegative().optional(),
    search: z.string().optional(),
  }),
});
