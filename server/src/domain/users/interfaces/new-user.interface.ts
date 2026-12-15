import type { Role } from '../constants/role.constants.ts';

export interface NewUser {
  name: string;
  email: string;
  cpf: string;
  phoneNumber?: string | null;
  /** Password hash. */
  password: string;
  zipCode: string;
  address: string;
  role?: Role;
}
