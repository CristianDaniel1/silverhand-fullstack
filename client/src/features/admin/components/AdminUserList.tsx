import { Badge } from '@/shared/components/ui/Badge';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Pagination } from '@/shared/components/ui/Pagination';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { PAGE_PARAM } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { formatDate } from '@/shared/utils/format.utils';
import { readPage } from '@/shared/utils/pagination.utils';
import { SEARCH_PARAM } from '../constants/admin.constants';
import { ROLE_LABELS } from '../data/role-labels.data';
import { useUsers } from '../hooks/queries/useUsers';
import { useAdminTableParams } from '../hooks/useAdminTableParams';
import { AdminSearchForm } from './AdminSearchForm';
import { UserRoleButton } from './UserRoleButton';

interface AdminUserListProps {
  /** The signed-in admin: their own role cannot be changed (the API refuses it too). */
  currentUserId?: string;
}

/** Accounts of the store, searchable by name or e-mail. */
export const AdminUserList = ({ currentUserId }: AdminUserListProps) => {
  const { searchParams, setFilter, setPage } = useAdminTableParams();
  const search = searchParams.get(SEARCH_PARAM) ?? undefined;
  const page = readPage(searchParams.get(PAGE_PARAM));
  const { data, isPending, isError, isPlaceholderData, refetch } = useUsers({ search, page });

  return (
    <div className="flex flex-col gap-6">
      <AdminSearchForm
        key={search}
        label="Buscar"
        placeholder="Nome ou e-mail"
        defaultValue={search}
        onSearch={(term) => setFilter(SEARCH_PARAM, term)}
      />

      {isPending && <Skeleton className="h-96" />}
      {isError && (
        <ErrorState
          description="Não foi possível carregar os usuários."
          onRetry={() => void refetch()}
        />
      )}
      {data && !data.items.length && (
        <EmptyState title="Ninguém encontrado" description="Tente outro nome ou e-mail." />
      )}
      {data && data.items.length > 0 && (
        <div className={cn('flex flex-col gap-4', isPlaceholderData && 'opacity-60')}>
          <p className="text-sm text-smoke">
            {data.total} {data.total === 1 ? 'usuário' : 'usuários'}
          </p>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-2xl border-collapse text-left text-sm">
              <caption className="sr-only">Usuários</caption>
              <thead>
                <tr className="border-b border-line text-smoke">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Nome
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    E-mail
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Papel
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Desde
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((user) => {
                  const isCurrentUser = user.id === currentUserId;

                  return (
                    <tr key={user.id} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                        {user.name}
                        {isCurrentUser && <span className="font-normal text-smoke"> (você)</span>}
                      </th>
                      <td className="py-3 pr-4 text-smoke">{user.email}</td>
                      <td className="py-3 pr-4">
                        <Badge tone={user.role === 'ADMIN_ROLE' ? 'brand' : 'neutral'}>
                          {ROLE_LABELS[user.role]}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 text-smoke">{formatDate(user.createdAt)}</td>
                      <td className="py-3 text-right">
                        {!isCurrentUser && <UserRoleButton user={user} />}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Pagination
            page={data.page}
            lastPage={data.lastPage}
            onPageChange={setPage}
            label="usuários"
          />
        </div>
      )}
    </div>
  );
};
