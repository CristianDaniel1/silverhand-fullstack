import { createBrowserRouter, type RouteObject } from 'react-router';
import { PageFallback } from '@/shared/components/layout/PageFallback';

import { ShopPage } from '@/pages/shop/ShopPage';
import { RootLayout } from '../layouts/RootLayout';
import { createAuthLoader, guestLoader } from './loaders/auth.loader';
import { instrumentLoader } from './loaders/instrument.loader';
import { RouteErrorPage } from './RouteErrorPage';

// Design system catalog; removed from production builds.
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: '/dev/ui',
        lazy: async () => {
          const { default: Component } = await import('@/pages/dev-ui/DevUiPage');
          return { Component };
        },
      },
      {
        path: '/dev/ui/auth',
        lazy: async () => {
          const { default: Component } = await import('@/pages/dev-ui/DevAuthPreviewPage');
          return { Component };
        },
      },
    ]
  : [];

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    HydrateFallback: PageFallback,
    children: [
      { index: true, Component: ShopPage },
      {
        path: 'instrumentos-de-cordas/:instrumentId',
        loader: instrumentLoader,
        lazy: async () => {
          const { InstrumentDetailsPage } =
            await import('@/pages/instrument-details/InstrumentDetailsPage');
          return { Component: InstrumentDetailsPage };
        },
      },
      {
        path: 'login',
        loader: guestLoader,
        lazy: async () => {
          const { LoginPage } = await import('@/pages/login/LoginPage');
          return { Component: LoginPage };
        },
      },
      {
        path: 'cadastro',
        loader: guestLoader,
        lazy: async () => {
          const { SignUpPage } = await import('@/pages/sign-up/SignUpPage');
          return { Component: SignUpPage };
        },
      },
      {
        path: 'esqueci-minha-senha',
        lazy: async () => {
          const { ForgotPasswordPage } = await import('@/pages/forgot-password/ForgotPasswordPage');
          return { Component: ForgotPasswordPage };
        },
      },
      {
        path: 'reset-senha',
        lazy: async () => {
          const { ResetPasswordPage } = await import('@/pages/reset-password/ResetPasswordPage');
          return { Component: ResetPasswordPage };
        },
      },
      {
        path: 'perfil',
        loader: createAuthLoader(),
        lazy: async () => {
          const { ProfilePage } = await import('@/pages/profile/ProfilePage');
          return { Component: ProfilePage };
        },
      },
      {
        path: 'fazer-pedido',
        loader: createAuthLoader(),
        lazy: async () => {
          const { CheckoutPage } = await import('@/pages/checkout/CheckoutPage');
          return { Component: CheckoutPage };
        },
      },
    ],
  },
  {
    path: '/admin',
    ErrorBoundary: RouteErrorPage,
    HydrateFallback: PageFallback,
    loader: createAuthLoader(['ADMIN_ROLE']),
    lazy: async () => {
      const { AdminLayout } = await import('../layouts/AdminLayout');
      return { Component: AdminLayout };
    },
    children: [
      {
        path: 'pedidos',
        lazy: async () => {
          const { AdminOrdersPage } = await import('@/pages/admin-orders/AdminOrdersPage');
          return { Component: AdminOrdersPage };
        },
      },
    ],
  },
  ...devRoutes,
]);
