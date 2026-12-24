import { AdminOrderList } from '@/features/orders/admin';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';

export const AdminOrdersPage = () => (
  <div className="flex flex-col gap-6">
    <PrivatePageMeta title="Pedidos" section="Painel" />
    <h1 className="font-display text-3xl text-ink">Pedidos</h1>
    <AdminOrderList />
  </div>
);
