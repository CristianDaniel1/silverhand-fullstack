import { QueryClient } from '@tanstack/react-query';
import { MAX_QUERY_RETRIES, NON_RETRYABLE_STATUSES } from '../constants/query.constants';
import { isApiError } from './api-error';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (isApiError(error) && NON_RETRYABLE_STATUSES.has(error.status)) return false;
        return failureCount < MAX_QUERY_RETRIES;
      },
    },
  },
});
