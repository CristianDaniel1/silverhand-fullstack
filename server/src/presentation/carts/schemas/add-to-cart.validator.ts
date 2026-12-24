import { z } from 'zod';
import { idSchema } from '../../shared/schemas/id.schema.ts';
import { CartQuantitySchema } from './cart-quantity.validator.ts';

export const AddToCartSchema = z.object({
  instrumentId: idSchema('instrument Id'),
  quantity: CartQuantitySchema.optional(),
});
