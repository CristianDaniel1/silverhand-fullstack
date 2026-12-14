import { z } from 'zod';
import { RegisterUserSchema } from '../../auth/schemas/register-user.validator.ts';

/** Admin-only user creation: the registration fields plus an optional role. */
export const UserSchema = z.object({
  body: RegisterUserSchema.shape.body.extend({
    role: z.enum(['ADMIN_ROLE', 'USER_ROLE']).optional(),
  }),
});
