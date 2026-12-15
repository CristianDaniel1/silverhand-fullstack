import { http } from '@/shared/lib/http';
import type { User } from '@/shared/interfaces/user.interface';
import type { LoginBody, RegisterBody, ResetPasswordBody } from '../interfaces/auth.interface';

/** User of the current session; rejects with a 401 ApiError when nobody is signed in. */
export const fetchSession = async (): Promise<User> => {
  const response = await http.get<User>('auth/check');
  return response.data;
};

export const login = async (body: LoginBody): Promise<User> => {
  const response = await http.post<User>('auth/login', body);
  return response.data;
};

export const register = async (body: RegisterBody): Promise<User> => {
  const response = await http.post<User>('auth/register', body);
  return response.data;
};

export const logout = async (): Promise<void> => {
  await http.post('auth/logout');
};

export const requestPasswordReset = async (email: string): Promise<void> => {
  await http.post('auth/request-password-reset', { email });
};

export const resetPassword = async (body: ResetPasswordBody): Promise<void> => {
  await http.post('auth/reset-password', body);
};
