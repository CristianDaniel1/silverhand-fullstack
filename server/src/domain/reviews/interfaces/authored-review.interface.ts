import type { ReviewEntity } from '../entities/review.entity.ts';
import type { ReviewedInstrument } from './reviewed-instrument.interface.ts';

/** A review in its author's list, with the instrument it is about. */
export interface AuthoredReview {
  review: ReviewEntity;
  instrument: ReviewedInstrument;
}
