import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { changePassword } from '../../api/profile.api';

export const useChangePassword = () =>
  useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      toast.success('Senha alterada');
    },
  });
