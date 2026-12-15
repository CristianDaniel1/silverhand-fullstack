import { z } from 'zod';
import { INSTRUMENT_CATEGORIES } from '../../../domain/instruments/constants/instrument.constants.ts';
import { fieldError } from '../../shared/schemas/field-error.ts';

/** Accepts "guitarra" as well as "GUITARRA". */
export const CategorySchema = z
  .string(fieldError('Category is required', 'Category must be a string'))
  .transform((category) => category.toUpperCase())
  .pipe(z.enum(INSTRUMENT_CATEGORIES, 'Category must be one of guitarra, contrabaixo, violao'));
