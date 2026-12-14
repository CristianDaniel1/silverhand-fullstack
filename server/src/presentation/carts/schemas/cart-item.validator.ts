import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const CartItemSchema = z.object({
  body: z.object({
    instrumentId: z
      .number(fieldError('instrument Id is required', 'instrument Id must be a number'))
      .int()
      .nonnegative(),
    quantity: z
      .number(fieldError('Quantity is required', 'Quantity must be a integer number'))
      .int()
      .nonnegative()
      .optional(),
  }),
});
