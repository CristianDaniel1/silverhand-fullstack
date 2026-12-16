import { z } from 'zod';
import type { User } from '../interfaces/user.interface';

export const UserSchema: z.ZodType<User> = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  cpf: z.string(),
  phoneNumber: z.string().nullable(),
  zipCode: z.string(),
  address: z.string(),
  profilePic: z.string().nullable(),
  role: z.enum(['USER_ROLE', 'ADMIN_ROLE']),
  createdAt: z.string(),
  updatedAt: z.string(),
});
