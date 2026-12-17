import { updateInstrument } from '../../api/admin.api';
import { useInstrumentMutation } from './useInstrumentMutation';

export const useUpdateInstrument = () =>
  useInstrumentMutation({
    mutationFn: updateInstrument,
    successMessage: 'Instrumento salvo',
    errorMessage: 'Não foi possível salvar o instrumento',
    isErrorShownInline: true,
  });
