import { z } from 'zod';

/**
 * Documents a paginated response (see PaginationResponseDto).
 *
 * @param itemSchema - Schema of each item.
 * @param id - Name of the component in the OpenAPI document.
 */
export const pageResponseSchema = <Item extends z.ZodType>(itemSchema: Item, id: string) =>
  z
    .object({
      items: z.array(itemSchema),
      page: z.number().int(),
      limit: z.number().int(),
      total: z.number().int(),
      lastPage: z.number().int(),
      hasNextPage: z.boolean(),
      hasPreviousPage: z.boolean(),
    })
    .meta({ id });
