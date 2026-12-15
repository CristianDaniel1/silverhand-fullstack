/** One page of a paginated query, with the total across all pages. */
export interface Page<Item> {
  items: Item[];
  total: number;
}
