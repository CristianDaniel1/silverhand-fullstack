export interface AddToCartDto {
  instrumentId: number;
  /** Units to add; defaults to 1. */
  quantity?: number;
}
