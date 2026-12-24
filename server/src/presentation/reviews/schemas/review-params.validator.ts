import { z } from 'zod';
import { fieldError } from '../../shared/schemas/field-error.ts';

export const ReviewParamsSchema = z.object({
  instrumentId: z.coerce
    .number(fieldError('Instrument id is required', 'Instrument id must be a number'))
    .int()
    .positive(),
});
