import { z } from 'zod';
import { ROLES } from '../../../domain/users/constants/role.constants.ts';
import { UserFieldsSchema } from './user-fields.validator.ts';

export const CreateUserSchema = z
  .object({
    ...UserFieldsSchema,
    phoneNumber: UserFieldsSchema.phoneNumber.optional(),
    role: z.enum(ROLES).optional(),
  })
  .meta({ id: 'CreateUserInput' });
