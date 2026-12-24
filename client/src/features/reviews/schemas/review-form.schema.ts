import { z } from 'zod';
import { REVIEW_COMMENT_MAX_LENGTH } from '../constants/reviews.constants';

export const ReviewFormSchema = z.object({
  rating: z
    .number({ error: 'Escolha de 1 a 5 estrelas' })
    .int()
    .min(1, 'Escolha de 1 a 5 estrelas')
    .max(5, 'Escolha de 1 a 5 estrelas'),
  comment: z
    .string()
    .trim()
    .max(
      REVIEW_COMMENT_MAX_LENGTH,
      `O comentário pode ter no máximo ${REVIEW_COMMENT_MAX_LENGTH} caracteres`,
    ),
});

export type ReviewFormValues = z.infer<typeof ReviewFormSchema>;
