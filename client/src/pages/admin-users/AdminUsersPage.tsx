import { AdminUserList } from '@/features/admin';
import { useAuth } from '@/features/auth';
import { PrivatePageMeta } from '@/shared/components/seo/PrivatePageMeta';

export const AdminUsersPage = () => {
  const { userAuth } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <PrivatePageMeta title="Usuários" section="Painel" />
      <h1 className="font-display text-3xl text-ink">Usuários</h1>
      <AdminUserList currentUserId={userAuth?.id} />
    </div>
  );
};
