import { createInstrument } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useCreateInstrument = () =>
  useInstrumentMutation({
    mutationFn: createInstrument,
    successMessage: 'Instrumento cadastrado. Agora adicione as fotos.',
    errorMessage: 'Não foi possível cadastrar o instrumento',
    isErrorShownInline: true,
  });
