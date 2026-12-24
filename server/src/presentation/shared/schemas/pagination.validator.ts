import { z } from 'zod';

/** Largest page size a client may request. */
export const MAX_PAGE_SIZE = 50;

/** Last page a client may ask for: keeps the offset within what the database accepts. */
const MAX_PAGE = 1_000_000;

export const PaginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(MAX_PAGE).default(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(12),
});
