import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const INSTRUMENT_CATEGORIES = ['guitarra', 'contrabaixo', 'violao'] as const;

export const InstrumentSchema = z.object({
  body: z.object({
    name: z.string(fieldError('Name is required', 'Name must be a string')),
    price: z.number(fieldError('Price is required', 'Price must be a number')).positive(),
    stringNum: z
      .number(fieldError('stringNum is required', 'stringNum must be a integer number'))
      .int()
      .positive(),
    quant: z
      .number(fieldError('Quantity is required', 'Quantity must be a integer number'))
      .int()
      .nonnegative(),
    image: z.string().optional(),
    category: z.enum(
      INSTRUMENT_CATEGORIES,
      fieldError('Category is required', 'Category must be of type enum category'),
    ),
  }),
});
