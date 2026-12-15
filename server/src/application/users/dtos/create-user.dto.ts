import type { Role } from '../../../domain/users/constants/role.constants.ts';

export interface CreateUserDto {
  name: string;
  email: string;
  cpf: string;
  phoneNumber?: string | null;
  password: string;
  zipCode: string;
  address: string;
  role?: Role;
}
