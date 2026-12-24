import { z } from 'zod';
import {
  MAX_RATING,
  MAX_REVIEW_COMMENT_LENGTH,
  MIN_RATING,
} from '../../../domain/reviews/constants/review.constants.ts';
import { fieldError } from '../../shared/schemas/field-error.ts';

export const SaveReviewSchema = z.object({
  rating: z
    .number(fieldError('Escolha uma nota', 'A nota deve ser um número'))
    .int('A nota deve ser um número inteiro')
    .min(MIN_RATING, `A nota mínima é ${MIN_RATING}`)
    .max(MAX_RATING, `A nota máxima é ${MAX_RATING}`)
    .meta({ example: 5 }),
  comment: z
    .string('O comentário deve ser um texto')
    .trim()
    .max(
      MAX_REVIEW_COMMENT_LENGTH,
      `O comentário pode ter no máximo ${MAX_REVIEW_COMMENT_LENGTH} caracteres`,
    )
    .nullish()
    .meta({ example: 'Timbre encorpado e braço confortável.' }),
});
