import { z } from 'zod';
import { UserFieldsSchema } from '@/shared/schemas/user-fields.schema';

export const UpdateUserSchema = z.object(UserFieldsSchema);

export type UpdateUserFormValues = z.infer<typeof UpdateUserSchema>;
