import { z } from 'zod';
import { passwordField, userFields } from './user-fields';

export const RegisterSchema = z
  .object({
    ...userFields,
    password: passwordField,
    confirmPassword: passwordField,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type RegisterType = z.infer<typeof RegisterSchema>;
