import { z } from 'zod';
import { passwordField, userFields } from './user-fields';

export const UpdateUserSchema = z.object({
  ...userFields,
  password: passwordField.optional(),
});

export type UpdateUserType = z.infer<typeof UpdateUserSchema>;
