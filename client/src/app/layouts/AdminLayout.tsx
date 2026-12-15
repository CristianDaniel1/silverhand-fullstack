import { Outlet } from 'react-router';
import { AdminFooter } from '@/shared/components/layout/AdminFooter';
import { ScrollToTop } from '@/shared/components/layout/ScrollToTop';
import { AdminHeader } from './components/AdminHeader';
import { AdminSidebar } from './components/AdminSidebar';

export const AdminLayout = () => (
  <>
    <AdminHeader /> <ScrollToTop />
    <main className="bg-slate-50 py-20">
      <div className="max-container mt-14 flex min-h-screen justify-center gap-14 rounded-md bg-white shadow-sm">
        <div className="grid w-full grid-cols-10 pb-14">
          <div className="relative col-span-2">
            <AdminSidebar />
          </div>
          <div className="col-span-8">
            <Outlet />
          </div>
        </div>
      </div>
    </main>
    <AdminFooter />
  </>
);
