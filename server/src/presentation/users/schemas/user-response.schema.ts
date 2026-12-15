import { z } from 'zod';
import type { UserResponseDto } from '../../../application/users/dtos/user-response.dto.ts';
import { ROLES } from '../../../domain/users/constants/role.constants.ts';
import { pageResponseSchema } from '../../shared/schemas/page-response.schema.ts';

export const UserResponseSchema = z
  .object({
    id: z.uuid(),
    name: z.string(),
    email: z.email(),
    cpf: z.string(),
    phoneNumber: z.string().nullable(),
    zipCode: z.string(),
    address: z.string(),
    profilePic: z.string().nullable(),
    role: z.enum(ROLES),
    createdAt: z.iso.datetime(),
    updatedAt: z.iso.datetime(),
  })
  .meta({ id: 'User' }) satisfies z.ZodType<UserResponseDto>;

export const UserPageResponseSchema = pageResponseSchema(UserResponseSchema, 'UserPage');
