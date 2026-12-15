import { z } from 'zod';
import { fieldError } from '../../shared/schemas/field-error.ts';
import { CartQuantitySchema } from './cart-quantity.validator.ts';

export const AddToCartSchema = z.object({
  instrumentId: z
    .number(fieldError('instrument Id is required', 'instrument Id must be a number'))
    .int()
    .positive(),
  quantity: CartQuantitySchema.optional(),
});
