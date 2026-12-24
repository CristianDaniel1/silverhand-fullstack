import { z } from 'zod';
import { fieldError } from '../../shared/schemas/field-error.ts';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

/** Any password: the rules for new ones must not lock out older accounts. */
const CurrentPasswordSchema = z
  .string(fieldError('Password is required', 'Password must be a string'))
  .min(1, 'Password is required');

export const LoginUserSchema = z
  .object({ email: UserFieldsSchema.email, password: CurrentPasswordSchema })
  .meta({ id: 'LoginInput' });
