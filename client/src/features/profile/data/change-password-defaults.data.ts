import type { ChangePasswordFormValues } from '../schemas/profile.schema';

/** Empty password form, also used to clear it after a change. */
export const EMPTY_PASSWORDS: ChangePasswordFormValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};
