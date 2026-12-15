import { z } from 'zod';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

export const RegisterUserSchema = z
  .object({ ...UserFieldsSchema, phoneNumber: UserFieldsSchema.phoneNumber.optional() })
  .meta({ id: 'RegisterInput' });
