import { AdminInstrumentList } from '@/features/admin';
import { PlusIcon } from '@/shared/components/icons/PlusIcon';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { ADMIN_ROUTES } from '@/shared/constants/routes.constants';

export const AdminInstrumentsPage = () => (
  <div className="flex flex-col gap-6">
    <PrivatePageMeta title="Instrumentos" section="Painel" />
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="font-display text-3xl text-ink">Instrumentos</h1>
      <ButtonLink to={ADMIN_ROUTES.newInstrument}>
        <PlusIcon className="size-5" /> Novo instrumento
      </ButtonLink>
    </div>
    <AdminInstrumentList />
  </div>
);
