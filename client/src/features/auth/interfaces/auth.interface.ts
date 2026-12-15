export interface LoginBody {
  email: string;
  password: string;
}

export interface RegisterBody {
  name: string;
  email: string;
  cpf: string;
  phoneNumber?: string;
  zipCode: string;
  address: string;
  password: string;
}

export interface ResetPasswordBody {
  /** Token from the link sent by e-mail. */
  token: string;
  newPassword: string;
}
