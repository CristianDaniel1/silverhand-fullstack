import { useSearchParams } from 'react-router';
import { useAuth } from '@/features/auth';
import { MyOrders } from '@/features/orders';
import {
  AddressForm,
  ChangePasswordForm,
  PersonalDataForm,
  ProfilePicture,
} from '@/features/profile';
import { Tabs } from '@/shared/components/ui/Tabs';
import { PROFILE_TAB_PARAM } from '@/shared/constants/routes.constants';
import { formatDateLong } from '@/shared/utils/format.utils';
import { firstName } from '@/shared/utils/string.utils';

/** Account page with tabs; `?aba=pedidos` opens the orders. The loader guarantees a user. */
export const ProfilePage = () => {
  const { userAuth } = useAuth();
  const [searchParams] = useSearchParams();
  const requestedTab = searchParams.get(PROFILE_TAB_PARAM) ?? undefined;

  if (!userAuth) return null;

  const tabs = [
    { id: 'pedidos', label: 'Pedidos', content: <MyOrders /> },
    { id: 'dados', label: 'Dados', content: <PersonalDataForm user={userAuth} /> },
    { id: 'endereco', label: 'Endereço', content: <AddressForm user={userAuth} /> },
    { id: 'seguranca', label: 'Segurança', content: <ChangePasswordForm userId={userAuth.id} /> },
  ];

  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
      <title>Minha conta · SilverHand</title>
      <header className="flex flex-wrap items-center gap-6">
        <ProfilePicture user={userAuth} />
        <div>
          <h1 className="font-display text-display text-ink">Olá, {firstName(userAuth.name)}</h1>
          <p className="text-smoke">
            {userAuth.email} · na banda desde {formatDateLong(userAuth.createdAt)}
          </p>
        </div>
      </header>
      <Tabs
        // Remounts on a new ?aba= (such as the header's "Meus pedidos" link).
        key={requestedTab}
        label="Seções da conta"
        tabs={tabs}
        defaultTabId={tabs.some((tab) => tab.id === requestedTab) ? requestedTab : 'pedidos'}
      />
    </main>
  );
};
