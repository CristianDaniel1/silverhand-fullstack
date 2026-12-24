import type { ReviewData } from './review-data.interface.ts';

export interface NewReview extends ReviewData {
  instrumentId: number;
  userId: string;
}
