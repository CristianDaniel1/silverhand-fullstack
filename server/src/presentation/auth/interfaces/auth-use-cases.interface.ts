import type {
  LoginUserUseCase,
  LogoutUserUseCase,
  RefreshSessionUseCase,
  RegisterUserUseCase,
  RequestPasswordResetUseCase,
  ResetPasswordUseCase,
} from '../../../application/auth/use-cases/index.ts';

export interface AuthUseCases {
  registerUser: RegisterUserUseCase;
  loginUser: LoginUserUseCase;
  refreshSession: RefreshSessionUseCase;
  logoutUser: LogoutUserUseCase;
  requestPasswordReset: RequestPasswordResetUseCase;
  resetPassword: ResetPasswordUseCase;
}
