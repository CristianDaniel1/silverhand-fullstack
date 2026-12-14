import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const ResetPasswordSchema = z.object({
  body: z.object({
    newPassword: z
      .string(fieldError('Password is required', 'Password must be a string'))
      .min(6, 'Password must have at least 6 characters'),
  }),
});
