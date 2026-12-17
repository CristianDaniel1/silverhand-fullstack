import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import { HomePage } from '@/pages/home/HomePage';
import { PageFallback } from '@/shared/components/layout/PageFallback';
import { ROUTES } from '@/shared/constants/routes.constants';
import { RootLayout } from '../layouts/RootLayout';
import { createAuthLoader, guestLoader } from './loaders/auth.loader';
import { homeLoader } from './loaders/home.loader';
import { instrumentLoader, legacyInstrumentLoader } from './loaders/instrument.loader';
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

const storeRoutes: RouteObject[] = [
  { index: true, loader: homeLoader, Component: HomePage },
  {
    path: 'instrumentos',
    lazy: async () => {
      const { CatalogPage } = await import('@/pages/catalog/CatalogPage');
      return { Component: CatalogPage };
    },
  },
  {
    path: 'instrumentos/:slug',
    loader: instrumentLoader,
    lazy: async () => {
      const { InstrumentDetailsPage } =
        await import('@/pages/instrument-details/InstrumentDetailsPage');
      return { Component: InstrumentDetailsPage };
    },
  },
  { path: 'instrumentos-de-cordas/:legacyParam', loader: legacyInstrumentLoader },
  {
    path: 'qual-e-o-seu-som',
    lazy: async () => {
      const { ToneFinderPage } = await import('@/pages/tone-finder/ToneFinderPage');
      return { Component: ToneFinderPage };
    },
  },
  {
    path: 'checkout',
    loader: createAuthLoader(),
    lazy: async () => {
      const { CheckoutPage } = await import('@/pages/checkout/CheckoutPage');
      return { Component: CheckoutPage };
    },
  },
  { path: 'fazer-pedido', loader: () => redirect(ROUTES.checkout) },
  {
    path: 'pedidos/:orderId',
    loader: createAuthLoader(),
    lazy: async () => {
      const { OrderPage } = await import('@/pages/order/OrderPage');
      return { Component: OrderPage };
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
];

// Account pages: inside the store layout, each with its own photo and line from Johnny.
const accountRoutes: RouteObject[] = [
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
];

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteErrorPage,
    HydrateFallback: PageFallback,
    children: [...storeRoutes, ...accountRoutes],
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
        index: true,
        lazy: async () => {
          const { AdminDashboardPage } = await import('@/pages/admin-dashboard/AdminDashboardPage');
          return { Component: AdminDashboardPage };
        },
      },
      {
        path: 'pedidos',
        lazy: async () => {
          const { AdminOrdersPage } = await import('@/pages/admin-orders/AdminOrdersPage');
          return { Component: AdminOrdersPage };
        },
      },
      {
        path: 'pedidos/:orderId',
        lazy: async () => {
          const { AdminOrderPage } = await import('@/pages/admin-order/AdminOrderPage');
          return { Component: AdminOrderPage };
        },
      },
      {
        path: 'instrumentos',
        lazy: async () => {
          const { AdminInstrumentsPage } =
            await import('@/pages/admin-instruments/AdminInstrumentsPage');
          return { Component: AdminInstrumentsPage };
        },
      },
      {
        path: 'instrumentos/novo',
        lazy: async () => {
          const { AdminInstrumentPage } =
            await import('@/pages/admin-instrument/AdminInstrumentPage');
          return { Component: AdminInstrumentPage };
        },
      },
      {
        path: 'instrumentos/:instrumentId',
        lazy: async () => {
          const { AdminInstrumentPage } =
            await import('@/pages/admin-instrument/AdminInstrumentPage');
          return { Component: AdminInstrumentPage };
        },
      },
      {
        path: 'usuarios',
        lazy: async () => {
          const { AdminUsersPage } = await import('@/pages/admin-users/AdminUsersPage');
          return { Component: AdminUsersPage };
        },
      },
    ],
  },
  ...devRoutes,
]);
