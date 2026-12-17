import { AdminUserList } from '@/features/admin';
import { useAuth } from '@/features/auth';

export const AdminUsersPage = () => {
  const { userAuth } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <title>Usuários · Painel SilverHand</title>
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Usuários</h1>
      <AdminUserList currentUserId={userAuth?.id} />
    </div>
  );
};
