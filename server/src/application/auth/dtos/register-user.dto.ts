export interface RegisterUserDto {
  name: string;
  email: string;
  cpf: string;
  phoneNumber?: string | null;
  password: string;
  zipCode: string;
  address: string;
  userAgent?: string;
}
