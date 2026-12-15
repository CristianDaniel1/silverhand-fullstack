import { z } from 'zod';
import { PasswordFieldSchema, UserFieldsSchema } from '@/shared/schemas/user-fields.schema';

export const RegisterSchema = z
  .object({
    ...UserFieldsSchema,
    password: PasswordFieldSchema,
    confirmPassword: PasswordFieldSchema,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type RegisterFormValues = z.infer<typeof RegisterSchema>;
