import { z } from 'zod';
import { fieldError } from '../../shared/schemas/field-error.ts';

/** bcrypt ignores everything after this many bytes, so longer passwords are refused. */
const MAX_PASSWORD_BYTES = 72;

const toDigits = (value: string) => value.replace(/\D/g, '');

/** Field validation shared by registration, admin creation, profile update and checkout. */
export const UserFieldsSchema = {
  name: z
    .string(fieldError('Name is required', 'Name must be a string'))
    .trim()
    .min(4, 'Name must have at least 4 characters')
    .max(100),
  email: z.email(fieldError('Email is required', 'Invalid email address')).toLowerCase(),
  cpf: z
    .string(fieldError('CPF is required'))
    .transform(toDigits)
    .pipe(z.string().length(11, 'CPF must have exactly 11 digits')),
  phoneNumber: z
    .string()
    .transform(toDigits)
    .pipe(z.string().min(8, 'Phone must have at least 8 digits').max(13))
    .or(z.literal('').transform(() => null))
    .nullable(),
  zipCode: z
    .string(fieldError('zipCode is required'))
    .transform(toDigits)
    .pipe(z.string().length(8, 'ZIP code must have exactly 8 digits')),
  address: z
    .string(fieldError('Address is required', 'Address must be a string'))
    .trim()
    .min(1)
    .max(255),
  password: z
    .string(fieldError('Password is required', 'Password must be a string'))
    .min(6, 'Password must have at least 6 characters')
    .refine(
      (password) => Buffer.byteLength(password) <= MAX_PASSWORD_BYTES,
      `Password must have at most ${MAX_PASSWORD_BYTES} bytes`,
    ),
};
