import { AdminSummaryCards, LowStockList } from '@/features/admin';
import { RecentOrders } from '@/features/orders/admin';
import { JohnnyQuote } from '@/shared/components/johnny/JohnnyQuote';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { ADMIN_ROUTES } from '@/shared/constants/routes.constants';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';

export const AdminDashboardPage = () => {
  const welcomeLine = useJohnnyLine('adminWelcome');

  return (
    <div className="flex flex-col gap-10">
      <PrivatePageMeta title="Visão geral" section="Painel" />
      <header className="flex flex-col gap-4">
        <h1 className="font-display text-3xl text-ink">Visão geral</h1>
        <JohnnyQuote line={welcomeLine} className="max-w-xl" />
      </header>

      <AdminSummaryCards />

      <section aria-labelledby="recent-orders-title" className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 id="recent-orders-title" className="font-display text-xl text-ink">
            Pedidos recentes
          </h2>
          <ButtonLink to={ADMIN_ROUTES.orders} variant="ghost" size="sm">
            Ver todos
          </ButtonLink>
        </div>
        <RecentOrders />
      </section>

      <section
        id="estoque-baixo"
        aria-labelledby="low-stock-title"
        className="flex scroll-mt-6 flex-col gap-4"
      >
        <h2 id="low-stock-title" className="font-display text-xl text-ink">
          Estoque baixo
        </h2>
        <LowStockList />
      </section>
    </div>
  );
};
