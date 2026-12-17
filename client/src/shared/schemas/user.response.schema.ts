import * as z from 'zod/mini';
import type { User } from '../interfaces/user.interface';

export const UserSchema: z.ZodMiniType<User> = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  cpf: z.string(),
  phoneNumber: z.nullable(z.string()),
  zipCode: z.string(),
  address: z.string(),
  profilePic: z.nullable(z.string()),
  role: z.enum(['USER_ROLE', 'ADMIN_ROLE']),
  createdAt: z.string(),
  updatedAt: z.string(),
});
