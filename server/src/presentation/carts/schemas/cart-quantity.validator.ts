import { z } from 'zod';
import { MAX_QUANTITY_PER_ITEM } from '../../../domain/carts/constants/cart.constants.ts';
import { fieldError } from '../../shared/schemas/field-error.ts';

export const CartQuantitySchema = z
  .number(fieldError('Quantity is required', 'Quantity must be a integer number'))
  .int()
  .min(1)
  .max(MAX_QUANTITY_PER_ITEM);
