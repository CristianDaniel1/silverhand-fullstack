import { QueryClientProvider } from '@tanstack/react-query';
import { isRouteErrorResponse, RouterProvider } from 'react-router';
import { Toaster } from '@/shared/components/ui/Toaster';
import { isApiError } from '@/shared/lib/api-error';
import { queryClient } from '@/shared/lib/query-client';
import { reportError } from '@/shared/lib/report-error';
import { usePagePreload } from './router/hooks/usePagePreload';
import { router, routes } from './router/routes';

/** Reports bugs only: the query client already reports API failures, and a 404 is no error. */
const reportRouteError = (error: unknown) => {
  if (!isRouteErrorResponse(error) && !isApiError(error)) reportError('route', error);
};

export const App = () => {
  usePagePreload(routes);

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <RouterProvider router={router} onError={reportRouteError} />
    </QueryClientProvider>
  );
};
