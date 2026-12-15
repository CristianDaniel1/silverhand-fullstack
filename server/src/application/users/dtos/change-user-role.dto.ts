import type { Role } from '../../../domain/users/constants/role.constants.ts';

export interface ChangeUserRoleDto {
  role: Role;
}
