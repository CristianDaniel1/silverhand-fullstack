import * as z from 'zod/mini';
import { pageSchema } from '@/shared/schemas/page.response.schema';
import type {
  AuthoredReview,
  InstrumentReviewsPage,
  MyReview,
  Review,
} from '../interfaces/review.interface';

export const ReviewSchema: z.ZodMiniType<Review> = z.object({
  id: z.number(),
  rating: z.number(),
  comment: z.nullable(z.string()),
  authorName: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const InstrumentReviewsPageSchema: z.ZodMiniType<InstrumentReviewsPage> = z.object({
  summary: z.object({
    average: z.number(),
    count: z.number(),
    distribution: z.array(z.object({ rating: z.number(), count: z.number() })),
  }),
  reviews: pageSchema(ReviewSchema),
});

export const MyReviewSchema: z.ZodMiniType<MyReview> = z.object({
  canReview: z.boolean(),
  review: z.nullable(ReviewSchema),
});

export const AuthoredReviewSchema: z.ZodMiniType<AuthoredReview> = z.object({
  id: z.number(),
  rating: z.number(),
  comment: z.nullable(z.string()),
  createdAt: z.string(),
  updatedAt: z.string(),
  instrument: z.object({
    id: z.number(),
    slug: z.string(),
    name: z.string(),
    image: z.nullable(z.string()),
  }),
});

export const AuthoredReviewPageSchema = pageSchema(AuthoredReviewSchema);
