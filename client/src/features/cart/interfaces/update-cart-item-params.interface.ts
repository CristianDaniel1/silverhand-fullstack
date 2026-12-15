export interface UpdateCartItemParams {
  id: number;
  /** New quantity (absolute value, not a delta). */
  quantity: number;
}
