/** Ratings a customer can pick, from 1 to 5 stars. */
export const RATING_VALUES = [1, 2, 3, 4, 5] as const;

export type RatingValue = (typeof RATING_VALUES)[number];

/** Word shown next to the stars while choosing a rating. */
export const RATING_LABELS: Record<RatingValue, string> = {
  1: 'Péssimo',
  2: 'Ruim',
  3: 'Regular',
  4: 'Bom',
  5: 'Excelente',
};
