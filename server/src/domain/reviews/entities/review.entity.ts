import { CustomError } from '../../shared/errors/custom.error.ts';
import { MAX_RATING, MIN_RATING } from '../constants/review.constants.ts';
import type { ReviewProps } from '../interfaces/review-props.interface.ts';

/** A customer's rating of an instrument they bought. */
export class ReviewEntity {
  public readonly id: number;
  public readonly instrumentId: number;
  public readonly userId: string;
  public readonly authorName: string;
  public readonly rating: number;
  public readonly comment: string | null;
  public readonly createdAt: Date;
  public readonly updatedAt: Date;

  constructor(props: ReviewProps) {
    this.id = props.id;
    this.instrumentId = props.instrumentId;
    this.userId = props.userId;
    this.authorName = props.authorName;
    this.rating = props.rating;
    this.comment = props.comment;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }

  /**
   * Ensures a rating is a whole number of stars within the scale.
   *
   * @param rating - Stars given by the customer.
   */
  static assertValidRating(rating: number) {
    const isWithinScale = rating >= MIN_RATING && rating <= MAX_RATING;
    if (Number.isInteger(rating) && isWithinScale) return;

    throw CustomError.badRequest(
      'INVALID_RATING',
      `A nota deve ser um número inteiro de ${MIN_RATING} a ${MAX_RATING}`,
    );
  }

  /** Public name of the author: first name and the initial of the last one ("Ana C."). */
  get authorDisplayName(): string {
    const names = this.authorName.trim().split(/\s+/);
    const firstName = names[0] ?? '';
    const lastName = names.length > 1 ? names.at(-1) : undefined;

    return lastName ? `${firstName} ${lastName.charAt(0).toUpperCase()}.` : firstName;
  }
}
