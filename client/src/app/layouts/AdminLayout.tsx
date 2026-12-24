import { Outlet, ScrollRestoration } from 'react-router';
import { IS_DEMO } from '@/shared/constants/demo.constants';
import { AdminHeader } from './components/AdminHeader';
import { DemoBanner } from './components/DemoBanner';
import { AdminSidebar } from './components/AdminSidebar';

/** Admin layout: light and utilitarian, with the brand kept discreet. */
export const AdminLayout = () => (
  <div className="flex min-h-dvh flex-col bg-paper-muted">
    <AdminHeader />
    <div className="mx-auto grid w-full max-w-7xl flex-1 grid-rows-[auto_1fr] gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[14rem_1fr] lg:grid-rows-1 lg:px-8">
      <AdminSidebar />
      <main className="min-w-0 border border-line bg-paper p-6">
        <Outlet />
      </main>
    </div>
    {IS_DEMO && <DemoBanner />}
    <ScrollRestoration />
  </div>
);
