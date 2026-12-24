import { useState, type ChangeEvent, type ReactNode } from 'react';
import coolGuitarImage from '@/assets/cool-guitar.webp';
import { FadersIcon } from '@/shared/components/icons/FadersIcon';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { ErrorState } from '@/shared/components/ui/ErrorState';
import { Select } from '@/shared/components/ui/Select';
import { Sheet } from '@/shared/components/ui/Sheet';
import { useJohnnyLine } from '@/shared/hooks/useJohnnyLine';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useInstruments } from '../hooks/queries/useInstruments';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { CATALOG_PAGE_SIZE, DEFAULT_CATALOG_SORT } from '../constants/catalog.constants';
import { CATEGORY_TITLES, SORT_OPTIONS } from '../data/catalog-filters.data';
import { activeFiltersOf } from '../utils/active-filters.utils';
import { isCatalogSort } from '../utils/catalog-params.utils';
import { ActiveFilterChips } from './ActiveFilterChips';
import { FilterPanel } from './FilterPanel';
import { InstrumentCard } from './InstrumentCard';
import { InstrumentCardSkeleton } from './InstrumentCardSkeleton';
import { InstrumentGrid } from './InstrumentGrid';

interface CatalogViewProps {
  /** Action shown on each card, such as the "add to cart" button. */
  renderAction?: (instrument: Instrument) => ReactNode;
}

/** Catalog with filters, sorting and chips (all kept in the URL) and "load more". */
export const CatalogView = ({ renderAction }: CatalogViewProps) => {
  const catalogParams = useCatalogParams();
  const { filters, setSort, removeFilter, clearFilters, clearFiltersAndSearch } = catalogParams;
  const {
    instruments,
    total,
    fetchNextPage,
    hasNextPage,
    isPending,
    isFetchingNextPage,
    isError,
    refetch,
  } = useInstruments(filters);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const noResultsLine = useJohnnyLine('noResults');

  const activeFilters = activeFiltersOf(filters);
  const title = filters.category ? CATEGORY_TITLES[filters.category] : 'Todos os instrumentos';
  const hasNoResults = !isPending && !isError && !instruments.length;
  const resultCountLabel = total === 1 ? '1 instrumento' : `${total ?? 0} instrumentos`;

  const handleSortChange = (event: ChangeEvent<HTMLSelectElement>) => {
    const { value } = event.target;
    if (isCatalogSort(value)) setSort(value);
  };

  const filterPanelProps = {
    filters,
    onCategoryChange: catalogParams.setCategory,
    onStringNumChange: catalogParams.setStringNum,
    onBrandChange: catalogParams.setBrand,
    onPriceRangeChange: catalogParams.setPriceRange,
    onClear: clearFilters,
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-10 sm:px-6 lg:grid-cols-[15rem_1fr] lg:px-8 lg:pt-10">
      <header className="relative isolate -mx-4 flex flex-col gap-2 overflow-hidden bg-ink px-4 py-10 sm:-mx-6 sm:px-6 lg:col-span-2 lg:mx-0 lg:px-10">
        <img
          src={coolGuitarImage}
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover opacity-35"
        />
        <h1 className="font-display text-display text-bone">{title}</h1>
        <p aria-live="polite" className="text-chrome">
          {isPending ? 'Carregando instrumentos…' : resultCountLabel}
        </p>
      </header>

      <aside aria-label="Filtros" className="hidden lg:block">
        <FilterPanel {...filterPanelProps} idPrefix="sidebar" />
      </aside>

      <div className="flex min-w-0 flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsFilterSheetOpen(true)}
            className="lg:hidden"
          >
            <FadersIcon className="size-5" />
            Filtros{activeFilters.length > 0 && ` (${activeFilters.length})`}
          </Button>
          <Select
            id="catalog-sort"
            label="Ordenar por"
            options={SORT_OPTIONS}
            value={filters.sort ?? DEFAULT_CATALOG_SORT}
            onChange={handleSortChange}
            className="w-48"
          />
        </div>

        <ActiveFilterChips
          activeFilters={activeFilters}
          onRemove={removeFilter}
          onClearAll={clearFiltersAndSearch}
        />

        {isError && (
          <ErrorState
            description="Não foi possível carregar os instrumentos."
            onRetry={() => void refetch()}
          />
        )}

        {hasNoResults && (
          <EmptyState
            title="Nenhum instrumento encontrado"
            description="Tente outra busca ou remova alguns filtros."
            johnnyLine={noResultsLine}
            action={
              activeFilters.length > 0 && (
                <Button variant="secondary" onClick={clearFiltersAndSearch}>
                  Limpar filtros e busca
                </Button>
              )
            }
          />
        )}

        {(instruments.length > 0 || isPending) && (
          <InstrumentGrid>
            {instruments.map((instrument) => (
              <InstrumentCard
                key={instrument.id}
                instrument={instrument}
                action={renderAction?.(instrument)}
              />
            ))}
            {(isPending || isFetchingNextPage) &&
              Array.from({ length: CATALOG_PAGE_SIZE / 2 }, (_, index) => (
                <InstrumentCardSkeleton key={index} />
              ))}
          </InstrumentGrid>
        )}

        {hasNextPage && !isFetchingNextPage && (
          <Button variant="secondary" onClick={() => void fetchNextPage()} className="self-center">
            Carregar mais
          </Button>
        )}
      </div>

      <Sheet
        side="left"
        isOpen={isFilterSheetOpen}
        onClose={() => setIsFilterSheetOpen(false)}
        title="Filtros"
      >
        <FilterPanel {...filterPanelProps} idPrefix="sheet" />
        <Button onClick={() => setIsFilterSheetOpen(false)} className="mt-8 w-full">
          Ver {resultCountLabel}
        </Button>
      </Sheet>
    </div>
  );
};
