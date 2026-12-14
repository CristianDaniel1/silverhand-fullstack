import { z } from 'zod';
import { fieldError } from '../../../shared/schemas/field-error.ts';

export const RegisterUserSchema = z.object({
  body: z.object({
    name: z
      .string(fieldError('Name is required', 'Name must be a string'))
      .min(4, 'Name must have at least 4 characters'),
    email: z.email(fieldError('Email is required', 'Invalid email address')),
    cpf: z.string(fieldError('CPF is required')),
    phoneNumber: z.string().optional(),
    password: z
      .string(fieldError('Password is required', 'Password must be a string'))
      .min(6, 'Password must have at least 6 characters'),
    zipCode: z
      .string(fieldError('zipCode is required'))
      .length(8, 'ZIP code must have exactly 8 digits'),
    address: z
      .string(fieldError('Address is required', 'Address must be a string'))
      .min(1)
      .max(255),
    profilePic: z.url('Profile picture must be a valid URL').optional(),
  }),
});
