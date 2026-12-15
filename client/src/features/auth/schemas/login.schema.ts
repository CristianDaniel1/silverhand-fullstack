import { z } from 'zod';

const emailSchema = z.email({
  error: (issue) => (issue.input === undefined ? 'E-mail é obrigatório' : 'E-mail inválido'),
});

const passwordSchema = z
  .string({ error: 'Senha é obrigatória' })
  .min(6, 'Senha precisa ter pelo menos 6 dígitos')
  .max(40, 'Também não exagera né');

export const LoginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const EmailSchema = z.object({
  email: emailSchema,
});

export const NewPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z
      .string()
      .min(6, 'Senha precisa ter pelo menos 6 dígitos')
      .max(40, 'Senha muito longa'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof LoginSchema>;
export type EmailFormValues = z.infer<typeof EmailSchema>;
export type NewPasswordFormValues = z.infer<typeof NewPasswordSchema>;
