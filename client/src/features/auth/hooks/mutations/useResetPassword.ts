import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ROUTES } from '@/shared/constants/routes.constants';
import { resetPassword } from '../../api/auth.api';

export const useResetPassword = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: resetPassword,
    onSuccess: async () => {
      await navigate(ROUTES.login, { replace: true });
      toast.success('Senha redefinida. Entre com a nova senha.');
    },
  });
};
