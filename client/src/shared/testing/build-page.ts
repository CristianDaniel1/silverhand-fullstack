import type { Page } from '../interfaces/page.interface';

/** A single page with every item, as the API sends lists. */
export const buildPage = <Item>(
  items: Item[],
  overrides: Partial<Page<Item>> = {},
): Page<Item> => ({
  items,
  page: 1,
  limit: 20,
  total: items.length,
  lastPage: 1,
  hasNextPage: false,
  hasPreviousPage: false,
  ...overrides,
});
