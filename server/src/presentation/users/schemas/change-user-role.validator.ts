import { z } from 'zod';
import { ROLES } from '../../../domain/users/constants/role.constants.ts';

export const ChangeUserRoleSchema = z.object({ role: z.enum(ROLES) });
