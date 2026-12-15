import { z } from 'zod';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

export const LoginUserSchema = z
  .object({ email: UserFieldsSchema.email, password: UserFieldsSchema.password })
  .meta({ id: 'LoginInput' });
