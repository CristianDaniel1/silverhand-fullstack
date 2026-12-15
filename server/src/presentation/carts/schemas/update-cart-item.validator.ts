import { z } from 'zod';
import { CartQuantitySchema } from './cart-quantity.validator.ts';

export const UpdateCartItemSchema = z.object({ quantity: CartQuantitySchema });
