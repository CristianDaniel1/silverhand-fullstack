import type { UpdateUserFormValues } from '../schemas/update-user.schema';

export interface UpdateUserParams {
  id: string;
  user: UpdateUserFormValues;
}
