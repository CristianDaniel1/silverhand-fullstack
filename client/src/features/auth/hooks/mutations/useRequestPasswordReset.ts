import { useMutation } from '@tanstack/react-query';
import { requestPasswordReset } from '../../api/auth.api';

/** The API answers the same for known and unknown e-mails, so nobody can probe accounts. */
export const useRequestPasswordReset = () =>
  useMutation({
    mutationFn: requestPasswordReset,
  });
