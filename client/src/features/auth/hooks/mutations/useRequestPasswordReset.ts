import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { requestPasswordReset } from '../../api/auth.api';

export const useRequestPasswordReset = () =>
  useMutation({
    mutationFn: requestPasswordReset,
    onSuccess: () => {
      toast.info('Foi enviado um e-mail para redefinir a sua senha');
    },
    onError: () => {
      toast.error('Erro ao enviar e-mail');
    },
  });
