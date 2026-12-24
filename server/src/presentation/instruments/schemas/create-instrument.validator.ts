import { z } from 'zod';
import { fieldError } from '../../shared/schemas/field-error.ts';
import {
  MAX_PRICE,
  MAX_STOCK,
  MAX_STRINGS,
  MIN_PRICE,
} from '../constants/instrument-limits.constants.ts';
import { CategorySchema } from './category.validator.ts';

export const CreateInstrumentSchema = z
  .object({
    name: z.string(fieldError('Name is required', 'Name must be a string')).trim().min(2).max(100),
    brand: z
      .string(fieldError('Brand is required', 'Brand must be a string'))
      .trim()
      .min(1)
      .max(60),
    description: z.string().nullable().optional(),
    legend: z.string().nullable().optional(),
    specs: z.record(z.string(), z.string()).nullable().optional(),
    price: z
      .number(fieldError('Price is required', 'Price must be a number'))
      .min(MIN_PRICE)
      .max(MAX_PRICE),
    stringNum: z
      .number(fieldError('stringNum is required', 'stringNum must be a integer number'))
      .int()
      .positive()
      .max(MAX_STRINGS),
    stock: z
      .number(fieldError('Stock is required', 'Stock must be a integer number'))
      .int()
      .nonnegative()
      .max(MAX_STOCK),
    category: CategorySchema,
    isFeatured: z.boolean().optional(),
    images: z.array(z.object({ url: z.url(), alt: z.string().optional() })).optional(),
  })
  .meta({ id: 'CreateInstrumentInput' });
