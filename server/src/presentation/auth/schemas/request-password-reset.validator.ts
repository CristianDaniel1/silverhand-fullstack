import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const RequestPasswordResetSchema = z.object({
  body: z.object({
    email: z.email(fieldError('Email is required', 'Invalid email address')),
  }),
});
