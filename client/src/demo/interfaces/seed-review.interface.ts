/** A line of reviews.seed.json: positions in the seed catalog and in the reviewer list. */
export interface SeedReview {
  instrumentIndex: number;
  reviewerIndex: number;
  rating: number;
  comment: string | null;
  daysAgo: number;
}

/** A past delivered order that backs a reviewer's reviews. */
export interface SeedPurchase {
  reviewerIndex: number;
  instrumentIndexes: number[];
  daysAgo: number;
}

export interface SeedReviews {
  reviews: SeedReview[];
  purchases: SeedPurchase[];
}
