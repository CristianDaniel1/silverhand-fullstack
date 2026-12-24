import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { MAX_QUERY_RETRIES, NON_RETRYABLE_STATUSES } from '../constants/query.constants';
import { isApiError } from './api-error';
import { reportRequestError } from './report-error';

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => reportRequestError(`query: ${query.queryHash}`, error),
  }),
  mutationCache: new MutationCache({
    onError: (error) => reportRequestError('mutation', error),
  }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (isApiError(error) && NON_RETRYABLE_STATUSES.has(error.status)) return false;
        return failureCount < MAX_QUERY_RETRIES;
      },
    },
  },
});
