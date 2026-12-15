/** Paginated list returned by the API. */
export interface Page<Item> {
  items: Item[];
  page: number;
  limit: number;
  total: number;
  lastPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
