import { z } from 'zod';
import { PasswordFieldSchema } from '@/shared/schemas/user-fields.schema';

const EmailFieldSchema = z.email({
  error: (issue) => (issue.input ? 'E-mail inválido' : 'Informe o seu e-mail'),
});

/** The password only has to be present: the rules of a new one do not apply to signing in. */
export const LoginSchema = z.object({
  email: EmailFieldSchema,
  password: z.string().min(1, 'Informe a sua senha'),
});

export const EmailSchema = z.object({
  email: EmailFieldSchema,
});

export const NewPasswordSchema = z
  .object({
    password: PasswordFieldSchema,
    confirmPassword: z.string(),
  })
  .refine((passwords) => passwords.password === passwords.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof LoginSchema>;
export type EmailFormValues = z.infer<typeof EmailSchema>;
export type NewPasswordFormValues = z.infer<typeof NewPasswordSchema>;
