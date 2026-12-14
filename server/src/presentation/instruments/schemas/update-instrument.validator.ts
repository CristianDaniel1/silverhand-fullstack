import { z } from 'zod';
import { IdSchema } from '../../../shared/schemas/id-number.validator.ts';
import { INSTRUMENT_CATEGORIES } from './instrument.validator.ts';

export const UpdateInstrumentSchema = z.object({
  body: z.object({
    name: z.string('Name must be a string').optional(),
    price: z.number('Price must be a number').positive().optional(),
    stringNum: z.number('stringNum must be a number').int().positive().optional(),
    quant: z.number().int().nonnegative().optional(),
    image: z.string().optional(),
    category: z.enum(INSTRUMENT_CATEGORIES, 'Category must be of type enum category').optional(),
  }),
  params: IdSchema.shape.params,
});
