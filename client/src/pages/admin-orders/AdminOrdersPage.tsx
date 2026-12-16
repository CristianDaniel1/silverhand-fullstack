import { AdminOrderList } from '@/features/orders';

export const AdminOrdersPage = () => (
  <div className="flex flex-col gap-6">
    <title>Pedidos · Painel SilverHand</title>
    <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Pedidos</h1>
    <AdminOrderList />
  </div>
);
