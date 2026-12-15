import { z } from 'zod';
import { UserFieldsSchema } from '../../users/schemas/user-fields.validator.ts';

export const RequestPasswordResetSchema = z.object({ email: UserFieldsSchema.email });
