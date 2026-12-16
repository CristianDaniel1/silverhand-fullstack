import { z } from 'zod';
import type { Page } from '../interfaces/page.interface';

/** Contract of a paginated list of `itemSchema`. */
export const pageSchema = <Item>(itemSchema: z.ZodType<Item>): z.ZodType<Page<Item>> =>
  z.object({
    items: z.array(itemSchema),
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    lastPage: z.number(),
    hasNextPage: z.boolean(),
    hasPreviousPage: z.boolean(),
  });
