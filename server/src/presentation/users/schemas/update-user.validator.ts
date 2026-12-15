import { z } from 'zod';
import { UserFieldsSchema } from './user-fields.validator.ts';

/** Profile fields; the role and the password have their own endpoints. */
export const UpdateUserSchema = z
  .object({
    name: UserFieldsSchema.name,
    email: UserFieldsSchema.email,
    cpf: UserFieldsSchema.cpf,
    phoneNumber: UserFieldsSchema.phoneNumber,
    zipCode: UserFieldsSchema.zipCode,
    address: UserFieldsSchema.address,
  })
  .partial()
  .meta({ id: 'UpdateUserInput' });
