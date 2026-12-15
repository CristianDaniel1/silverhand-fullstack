export interface UserProfileUpdate {
  name?: string;
  email?: string;
  cpf?: string;
  phoneNumber?: string | null;
  zipCode?: string;
  address?: string;
  profilePic?: string | null;
}
