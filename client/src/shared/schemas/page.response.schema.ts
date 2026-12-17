import * as z from 'zod/mini';
import type { Page } from '../interfaces/page.interface';

/** Contract of a paginated list of `itemSchema`. */
export const pageSchema = <Item>(itemSchema: z.ZodMiniType<Item>): z.ZodMiniType<Page<Item>> =>
  z.object({
    items: z.array(itemSchema),
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    lastPage: z.number(),
    hasNextPage: z.boolean(),
    hasPreviousPage: z.boolean(),
  });
