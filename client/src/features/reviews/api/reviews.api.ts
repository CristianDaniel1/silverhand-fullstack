import type { Page } from '@/shared/interfaces/page.interface';
import { http } from '@/shared/lib/http';
import { parseResponse } from '@/shared/lib/parse-response';
import { REVIEWS_PAGE_SIZE } from '../constants/reviews.constants';
import type { FetchInstrumentReviewsParams } from '../interfaces/fetch-instrument-reviews-params.interface';
import type {
  AuthoredReview,
  InstrumentReviewsPage,
  MyReview,
  Review,
} from '../interfaces/review.interface';
import type { SaveReviewParams } from '../interfaces/save-review-params.interface';
import {
  AuthoredReviewPageSchema,
  InstrumentReviewsPageSchema,
  MyReviewSchema,
  ReviewSchema,
} from '../schemas/review.response.schema';

const reviewsPath = (instrumentId: number) => `instruments/${instrumentId}/reviews`;

/** One page of an instrument's reviews, newest first, with the rating overview. */
export const fetchInstrumentReviews = async ({
  instrumentId,
  page,
  signal,
}: FetchInstrumentReviewsParams): Promise<InstrumentReviewsPage> => {
  const response = await http.get<unknown>(reviewsPath(instrumentId), {
    params: { page, limit: REVIEWS_PAGE_SIZE },
    signal,
  });
  return parseResponse(InstrumentReviewsPageSchema, response.data);
};

/** Whether the signed-in user may review the instrument and their current review. */
export const fetchMyReview = async (
  instrumentId: number,
  signal?: AbortSignal,
): Promise<MyReview> => {
  const response = await http.get<unknown>(`${reviewsPath(instrumentId)}/me`, { signal });
  return parseResponse(MyReviewSchema, response.data);
};

/** Creates the user's review or edits the one they already wrote. */
export const saveReview = async ({
  instrumentId,
  rating,
  comment,
}: SaveReviewParams): Promise<Review> => {
  const response = await http.put<unknown>(`${reviewsPath(instrumentId)}/me`, {
    rating,
    comment: comment || null,
  });
  return parseResponse(ReviewSchema, response.data);
};

/** Reviews the signed-in user wrote, newest first, with their instruments. */
export const fetchAuthoredReviews = async (
  page: number,
  signal?: AbortSignal,
): Promise<Page<AuthoredReview>> => {
  const response = await http.get<unknown>('reviews/mine', {
    params: { page, limit: REVIEWS_PAGE_SIZE },
    signal,
  });
  return parseResponse(AuthoredReviewPageSchema, response.data);
};

export const deleteReview = async (instrumentId: number): Promise<void> => {
  await http.delete(`${reviewsPath(instrumentId)}/me`);
};
