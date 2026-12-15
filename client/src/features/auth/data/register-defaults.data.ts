import type { RegisterFormValues } from '../schemas/register.schema';

/** Empty registration form. */
export const REGISTER_DEFAULT_VALUES: RegisterFormValues = {
  name: '',
  email: '',
  cpf: '',
  phoneNumber: '',
  address: '',
  zipCode: '',
  password: '',
  confirmPassword: '',
};
