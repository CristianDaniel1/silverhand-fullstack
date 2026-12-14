import { Outlet } from 'react-router';
import { AdminFooter } from '../components/admin/AdminFooter';
import { AdminHeader } from '../components/admin/AdminHeader';
import { Sidebar } from '../components/admin/Sidebar';
import { ScrollToTop } from '../components/ScrollToTop';

const LayoutAdmin = () => (
  <>
    <AdminHeader /> <ScrollToTop />
    <main className="bg-slate-50 py-20">
      <div className="max-container mt-14 flex min-h-screen justify-center gap-14 rounded-md bg-white shadow-sm">
        <div className="grid w-full grid-cols-10 pb-14">
          <div className="relative col-span-2">
            <Sidebar />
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

export default LayoutAdmin;
