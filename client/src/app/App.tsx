import { QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import { Toaster } from '@/shared/components/ui/Toaster';
import { queryClient } from '@/shared/lib/query-client';
import { router } from './router/routes';

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <Toaster />
    <RouterProvider router={router} />
  </QueryClientProvider>
);
