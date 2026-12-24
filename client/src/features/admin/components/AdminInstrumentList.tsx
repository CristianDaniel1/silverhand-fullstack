import type { ChangeEvent } from 'react';
import { Link } from 'react-router';
import { Badge } from '@/shared/components/ui/Badge';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Pagination } from '@/shared/components/ui/Pagination';
import { Select } from '@/shared/components/ui/Select';
import { Skeleton } from '@/shared/components/ui/Skeleton';
import { PAGE_PARAM, adminInstrumentRoute } from '@/shared/constants/routes.constants';
import { CATEGORY_LABELS } from '@/shared/data/instrument-categories.data';
import { cn } from '@/shared/lib/cn';
import { formatCurrency } from '@/shared/utils/format.utils';
import { readPage } from '@/shared/utils/pagination.utils';
import { ARCHIVED_PARAM, CATEGORY_PARAM, SEARCH_PARAM } from '../constants/admin.constants';
import { ARCHIVED_OPTIONS, CATEGORY_OPTIONS } from '../data/instrument-options.data';
import { useAdminInstruments } from '../hooks/queries/useAdminInstruments';
import { useAdminTableParams } from '../hooks/useAdminTableParams';
import { readArchived, readCategory } from '../utils/admin-params.utils';
import { AdminSearchForm } from './AdminSearchForm';
import { InstrumentArchiveButton } from './InstrumentArchiveButton';

/** Every instrument, with search, category and situation filters kept in the URL. */
export const AdminInstrumentList = () => {
  const { searchParams, setFilter, setPage } = useAdminTableParams();
  const search = searchParams.get(SEARCH_PARAM) ?? undefined;
  const category = readCategory(searchParams.get(CATEGORY_PARAM));
  const archived = readArchived(searchParams.get(ARCHIVED_PARAM));
  const page = readPage(searchParams.get(PAGE_PARAM));
  const { data, isPending, isError, isPlaceholderData, refetch } = useAdminInstruments({
    search,
    category,
    archived,
    page,
  });

  const handleArchivedChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    setFilter(ARCHIVED_PARAM, value === 'exclude' ? undefined : value);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end gap-4">
        <AdminSearchForm
          key={search}
          label="Buscar"
          placeholder="Nome ou marca"
          defaultValue={search}
          onSearch={(term) => setFilter(SEARCH_PARAM, term)}
        />
        <Select
          id="instruments-category"
          label="Categoria"
          placeholder="Todas"
          options={CATEGORY_OPTIONS}
          value={category ?? ''}
          onChange={(event) => setFilter(CATEGORY_PARAM, event.target.value || undefined)}
        />
        <Select
          id="instruments-archived"
          label="Situação"
          options={ARCHIVED_OPTIONS}
          value={archived}
          onChange={handleArchivedChange}
        />
      </div>

      {isPending && <Skeleton className="h-96" />}
      {isError && (
        <ErrorState
          description="Não foi possível carregar os instrumentos."
          onRetry={() => void refetch()}
        />
      )}
      {data && !data.items.length && (
        <EmptyState title="Nenhum instrumento" description="Nada com esses filtros." />
      )}
      {data && data.items.length > 0 && (
        <div className={cn('flex flex-col gap-4', isPlaceholderData && 'opacity-60')}>
          <p className="text-sm text-smoke">
            {data.total} {data.total === 1 ? 'instrumento' : 'instrumentos'}
          </p>
          <div className="relative overflow-x-auto">
            <table className="w-full min-w-2xl border-collapse text-left text-sm">
              <caption className="sr-only">Instrumentos</caption>
              <thead>
                <tr className="border-b border-line text-smoke">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    <span className="sr-only">Foto</span>
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Instrumento
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Categoria
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold">
                    Preço
                  </th>
                  <th scope="col" className="py-3 pr-4 text-right font-semibold">
                    Estoque
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    <span className="sr-only">Ações</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.items.map((instrument) => (
                  <tr key={instrument.id} className="border-b border-line">
                    <td className="py-2 pr-4">
                      {instrument.image ? (
                        <img
                          src={instrument.image}
                          alt=""
                          className="size-12 max-w-none border border-line object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <span className="block size-12 border border-dashed border-line" />
                      )}
                    </td>
                    <th scope="row" className="py-2 pr-4 font-normal">
                      <Link
                        to={adminInstrumentRoute(instrument.id)}
                        className="font-semibold text-ink underline decoration-line underline-offset-4 hover:text-ember-deep hover:decoration-ember-deep"
                      >
                        {instrument.name}
                      </Link>
                      <span className="flex items-center gap-2 text-smoke">
                        {instrument.brand}
                        {instrument.archived && <Badge>Arquivado</Badge>}
                        {instrument.isFeatured && <Badge tone="brand">Escolha do Johnny</Badge>}
                      </span>
                    </th>
                    <td className="py-2 pr-4 text-smoke">{CATEGORY_LABELS[instrument.category]}</td>
                    <td className="py-2 pr-4 text-right tabular-nums">
                      {formatCurrency(instrument.price)}
                    </td>
                    <td
                      className={cn(
                        'py-2 pr-4 text-right font-semibold tabular-nums',
                        instrument.stock === 0 && 'text-danger',
                      )}
                    >
                      {instrument.stock}
                    </td>
                    <td className="py-2 text-right">
                      <InstrumentArchiveButton instrument={instrument} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination
            page={data.page}
            lastPage={data.lastPage}
            onPageChange={setPage}
            label="instrumentos"
          />
        </div>
      )}
    </div>
  );
};
