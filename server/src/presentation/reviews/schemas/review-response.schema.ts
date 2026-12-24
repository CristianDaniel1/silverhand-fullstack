import { z } from 'zod';
import type { AuthoredReviewResponseDto } from '../../../application/reviews/dtos/authored-review-response.dto.ts';
import type { InstrumentReviewsResponseDto } from '../../../application/reviews/dtos/instrument-reviews-response.dto.ts';
import type { MyReviewResponseDto } from '../../../application/reviews/dtos/my-review-response.dto.ts';
import type { ReviewResponseDto } from '../../../application/reviews/dtos/review-response.dto.ts';
import { pageResponseSchema } from '../../shared/schemas/page-response.schema.ts';

export const ReviewResponseSchema = z
  .object({
    id: z.number().int(),
    rating: z.number().int().min(1).max(5),
    comment: z.string().nullable(),
    authorName: z.string().meta({ description: 'Primeiro nome e inicial do sobrenome' }),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .meta({ id: 'Review' }) satisfies z.ZodType<ReviewResponseDto>;

export const InstrumentReviewsResponseSchema = z
  .object({
    summary: z.object({
      average: z.number().meta({ description: 'Média com uma casa decimal (0 sem avaliações)' }),
      count: z.number().int(),
      distribution: z
        .array(z.object({ rating: z.number().int(), count: z.number().int() }))
        .meta({ description: 'Quantas avaliações de 5 a 1 estrela' }),
    }),
    reviews: pageResponseSchema(ReviewResponseSchema, 'ReviewPage'),
  })
  .meta({ id: 'InstrumentReviews' }) satisfies z.ZodType<InstrumentReviewsResponseDto>;

export const MyReviewResponseSchema = z
  .object({
    canReview: z.boolean().meta({ description: 'Se o usuário comprou o instrumento' }),
    review: ReviewResponseSchema.nullable(),
  })
  .meta({ id: 'MyReview' }) satisfies z.ZodType<MyReviewResponseDto>;

export const AuthoredReviewResponseSchema = z
  .object({
    id: z.number().int(),
    rating: z.number().int().min(1).max(5),
    comment: z.string().nullable(),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
    instrument: z.object({
      id: z.number().int(),
      slug: z.string(),
      name: z.string(),
      image: z.string().nullable(),
    }),
  })
  .meta({ id: 'AuthoredReview' }) satisfies z.ZodType<AuthoredReviewResponseDto>;

export const AuthoredReviewPageResponseSchema = pageResponseSchema(
  AuthoredReviewResponseSchema,
  'AuthoredReviewPage',
);
