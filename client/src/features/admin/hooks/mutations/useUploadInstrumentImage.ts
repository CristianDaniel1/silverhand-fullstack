import { uploadInstrumentImage } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useUploadInstrumentImage = () =>
  useInstrumentMutation({
    mutationFn: uploadInstrumentImage,
    successMessage: 'Foto adicionada',
    errorMessage: 'Não foi possível enviar a foto',
  });
