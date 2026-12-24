/** Rating of an instrument, summed up from its reviews. */
export interface InstrumentRating {
  /** Average with one decimal place; 0 when there are no reviews. */
  average: number;
  count: number;
}
