export type Role = 'USER_ROLE' | 'ADMIN_ROLE';

/** Account of the signed-in user, as returned by the API (never includes the password). */
export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phoneNumber: string | null;
  zipCode: string;
  address: string;
  profilePic: string | null;
  role: Role;
  createdAt: string;
  updatedAt: string;
}
