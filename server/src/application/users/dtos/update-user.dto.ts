export interface UpdateUserDto {
  name?: string;
  email?: string;
  cpf?: string;
  phoneNumber?: string | null;
  zipCode?: string;
  address?: string;
}
