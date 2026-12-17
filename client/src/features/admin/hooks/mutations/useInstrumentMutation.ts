import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { INSTRUMENTS_QUERY_KEY } from '@/shared/constants/query.constants';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { adminKeys } from '../../api/admin.keys';

interface UseInstrumentMutationOptions<Params> {
  mutationFn: (params: Params) => Promise<Instrument>;
  successMessage: string;
  errorMessage: string;
  /** Skips the error toast, for forms that show the error next to the field instead. */
  isErrorShownInline?: boolean;
}

/**
 * Shared by every instrument change: caches the saved instrument and refreshes the
 * admin tables, the dashboard and the store, so the catalog shows the change at once.
 */
export const useInstrumentMutation = <Params>({
  mutationFn,
  successMessage,
  errorMessage,
  isErrorShownInline = false,
}: UseInstrumentMutationOptions<Params>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (instrument) => {
      queryClient.setQueryData(adminKeys.instrument(instrument.id), instrument);
      void queryClient.invalidateQueries({ queryKey: INSTRUMENTS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: adminKeys.summary() });
      toast.success(successMessage);
    },
    onError: (error) => {
      if (!isErrorShownInline) toast.error(error.message || errorMessage);
    },
  });
};
