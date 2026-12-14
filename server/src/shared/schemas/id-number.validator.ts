import { z } from 'zod';
import { fieldError } from './field-error.ts';

export const IdSchema = z.object({
  params: z.object({
    id: z.coerce.number(fieldError('Id is required', 'Id must be a number')).int().nonnegative(),
  }),
});
