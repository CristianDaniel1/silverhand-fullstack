import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, renderHook } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { MemoryRouter } from 'react-router';
import type { RenderOptions } from './interfaces/render-options.interface';

interface WrapperProps {
  children: ReactNode;
}

const createTestQueryClient = () =>
  new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });

const createWrapper = ({ route = '/' }: RenderOptions) => {
  const queryClient = createTestQueryClient();

  const Wrapper = ({ children }: WrapperProps) => (
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    </QueryClientProvider>
  );

  return { Wrapper, queryClient };
};

/** Renders with a fresh query client and an in-memory router. */
export const renderWithProviders = (ui: ReactElement, options: RenderOptions = {}) => {
  const { Wrapper, queryClient } = createWrapper(options);
  return { ...render(ui, { wrapper: Wrapper }), queryClient };
};

/** renderHook with the same providers as renderWithProviders. */
export const renderHookWithProviders = <Result,>(
  hook: () => Result,
  options: RenderOptions = {},
) => {
  const { Wrapper, queryClient } = createWrapper(options);
  return { ...renderHook(hook, { wrapper: Wrapper }), queryClient };
};
