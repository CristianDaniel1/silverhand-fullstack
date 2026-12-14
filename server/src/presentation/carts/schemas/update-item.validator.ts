import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const UpdateItemSchema = z.object({
  body: z.object({
    quantity: z
      .number(fieldError('Quantity is required', 'Quantity must be a integer number'))
      .int()
      .optional(),
  }),
});
