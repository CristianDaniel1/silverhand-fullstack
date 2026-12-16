import { z } from 'zod';
import { PasswordFieldSchema, UserFieldsSchema } from '@/shared/schemas/user-fields.schema';

export const PersonalDataSchema = z.object({
  name: UserFieldsSchema.name,
  email: UserFieldsSchema.email,
  cpf: UserFieldsSchema.cpf,
  phoneNumber: UserFieldsSchema.phoneNumber,
});

export const AddressSchema = z.object({
  zipCode: UserFieldsSchema.zipCode,
  address: UserFieldsSchema.address,
});

export const ChangePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, 'Informe a senha atual'),
    newPassword: PasswordFieldSchema,
    confirmPassword: z.string(),
  })
  .refine((passwords) => passwords.newPassword === passwords.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  })
  .refine((passwords) => passwords.newPassword !== passwords.currentPassword, {
    message: 'A nova senha precisa ser diferente da atual',
    path: ['newPassword'],
  });

export type PersonalDataFormValues = z.infer<typeof PersonalDataSchema>;
export type AddressFormValues = z.infer<typeof AddressSchema>;
export type ChangePasswordFormValues = z.infer<typeof ChangePasswordSchema>;
