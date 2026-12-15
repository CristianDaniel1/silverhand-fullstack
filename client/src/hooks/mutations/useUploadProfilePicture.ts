import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { queryClient } from '../../libs/tanstackQuery';
import { uploadProfilePicture } from '../../services/users/uploadProfilePicture';
import type { CustomError } from '../../utils/CustomError';

export const useUploadProfilePicture = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: uploadProfilePicture,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['userAuth'] });
      toast.success('Foto atualizada!');
    },
    onError: (error: CustomError) => {
      toast.error(error.message || 'Não foi possível enviar a foto');
    },
  });

  return { mutate, isPending };
};
