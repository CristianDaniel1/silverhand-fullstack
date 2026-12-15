import { z } from 'zod';
import { CardSchema } from './card.validator.ts';

export const PayWithCardSchema = z.object({
  card: CardSchema,
  installments: z.number().int().min(1).default(1),
});
