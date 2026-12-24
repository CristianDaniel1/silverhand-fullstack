export interface SaveReviewDto {
  /** Whole stars, from 1 to 5. */
  rating: number;
  /** Optional text; blank comments are stored as no comment. */
  comment?: string | null | undefined;
}
