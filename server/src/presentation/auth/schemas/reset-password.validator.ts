import { z } from 'zod';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

export const ResetPasswordSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  newPassword: UserFieldsSchema.password,
});
