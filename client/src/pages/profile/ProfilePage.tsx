import { useSearchParams } from 'react-router';
import profileBackgroundImage from '@/assets/guitar-img-2.webp';
import { useAuth } from '@/features/auth';
import { MyOrders } from '@/features/orders';
import {
  AddressForm,
  ChangePasswordForm,
  PersonalDataForm,
  ProfilePicture,
} from '@/features/profile';
import { AuthoredReviews } from '@/features/reviews';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Tabs } from '@/shared/components/ui/Tabs';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';
import { PROFILE_TAB_PARAM } from '@/shared/constants/routes.constants';
import { formatDateLong } from '@/shared/utils/format.utils';
import { firstName } from '@/shared/utils/string.utils';

/**
 * Account page with tabs, in a card over a guitar photo pinned to the viewport (as in the
 * original store); a new `?aba=` (such as `pedidos` or `avaliacoes`) remounts the tabs on
 * that one.
 */
export const ProfilePage = () => {
  const { userAuth, isError, refetch } = useAuth();
  const [searchParams] = useSearchParams();
  const requestedTab = searchParams.get(PROFILE_TAB_PARAM) ?? undefined;

  if (!userAuth) {
    return isError ? (
      <main>
        <ErrorState
          description="Não foi possível carregar sua conta."
          onRetry={() => void refetch()}
        />
      </main>
    ) : null;
  }

  const tabs = [
    { id: 'pedidos', label: 'Pedidos', content: <MyOrders /> },
    { id: 'avaliacoes', label: 'Avaliações', content: <AuthoredReviews /> },
    { id: 'dados', label: 'Dados', content: <PersonalDataForm user={userAuth} /> },
    { id: 'endereco', label: 'Endereço', content: <AddressForm user={userAuth} /> },
    { id: 'seguranca', label: 'Segurança', content: <ChangePasswordForm userId={userAuth.id} /> },
  ];

  return (
    <main
      style={{ backgroundImage: `url(${profileBackgroundImage})` }}
      className="bg-ink bg-cover bg-fixed bg-center px-4 py-10 sm:px-6 lg:py-16"
    >
      <PrivatePageMeta title="Minha conta" />
      <div className="mx-auto flex max-w-4xl animate-rise flex-col gap-10 rounded-control bg-paper p-6 shadow-2xl sm:p-10">
        <header className="flex flex-wrap items-center gap-6">
          <ProfilePicture user={userAuth} />
          <div className="min-w-0">
            <h1 className="font-display text-display text-ink">Olá, {firstName(userAuth.name)}</h1>
            <p className="text-smoke">
              {userAuth.email} · na banda desde {formatDateLong(userAuth.createdAt)}
            </p>
          </div>
        </header>
        <Tabs
          key={requestedTab}
          label="Seções da conta"
          tabs={tabs}
          defaultTabId={tabs.some((tab) => tab.id === requestedTab) ? requestedTab : 'pedidos'}
        />
      </div>
    </main>
  );
};
