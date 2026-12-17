import type { Role } from '@/shared/interfaces/user.interface';

export interface ChangeRoleParams {
  userId: string;
  role: Role;
}
