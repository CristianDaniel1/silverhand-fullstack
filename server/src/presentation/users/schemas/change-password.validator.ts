import { z } from 'zod';
import { UserFieldsSchema } from './user-fields.validator.ts';

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: UserFieldsSchema.password,
});
