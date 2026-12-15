import type { Role } from '../constants/role.constants.ts';

export interface UserProps {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phoneNumber: string | null;
  /** Password hash; never the plain password. */
  password: string;
  zipCode: string;
  address: string;
  profilePic: string | null;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}
