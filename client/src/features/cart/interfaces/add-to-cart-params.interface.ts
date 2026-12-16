export interface AddToCartParams {
  instrumentId: number;
  /** Units to add; the API adds one when omitted. */
  quantity?: number;
}
