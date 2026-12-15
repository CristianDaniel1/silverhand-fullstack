import type { ReactNode } from 'react';
import coolGuitarImage from '@/assets/cool-guitar.webp';
import { Button } from '@/shared/components/legacy-ui/Button';
import { ErrorMessage } from '@/shared/components/legacy-ui/ErrorMessage';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useInstruments } from '../hooks/queries/useInstruments';
import { CATALOG_PAGE_SIZE } from '../constants/catalog.constants';
import { CATALOG_SECTION_ID } from '../constants/catalog-url.constants';
import { useCatalogParams } from '../hooks/useCatalogParams';
import { Filter } from './Filter';
import { ItemSkeleton } from './ItemSkeleton';
import { Search } from './Search';
import { ShopItem } from './ShopItem';
import { ShopList } from './ShopList';

interface ShopContainerProps {
  /** Action shown on each card, such as the "add to cart" button. */
  renderAction?: (instrument: Instrument) => ReactNode;
}

/** Catalog with search, filters (kept in the URL) and "load more". */
export const ShopContainer = ({ renderAction }: ShopContainerProps) => {
  const { filters, setCategory, setStringNum, setSearch, clearFilters } = useCatalogParams();
  const { instruments, fetchNextPage, hasNextPage, isPending, isFetchingNextPage, isError, error } =
    useInstruments(filters);

  const isFetching = isPending || isFetchingNextPage;
  const hasNoResults = !isFetching && !isError && !instruments.length;

  return (
    <>
      <div className="relative flex h-28 flex-wrap items-center justify-between gap-6 bg-secundary sm:h-40 md:h-60">
        <img
          src={coolGuitarImage}
          loading="lazy"
          alt="guitarra legal"
          className="h-full w-full object-cover opacity-40"
        />
        <h2 className="absolute w-full padding-y text-center font-merry text-2xl font-light text-white sm:text-3xl xl:text-4xl">
          Instrumentos de Cordas
        </h2>
      </div>
      <section id={CATALOG_SECTION_ID} className="max-container min-h-[80vh] padding-x padding-y">
        <div className="mb-12 flex flex-col flex-wrap gap-6 border-b border-b-secundary/10 md:justify-between md:pb-8 lg:flex-row">
          <Search onSearch={setSearch} />
          <Filter
            filters={filters}
            onCategoryChange={setCategory}
            onStringNumChange={setStringNum}
            onClear={clearFilters}
          />
        </div>
        {filters.search && (
          <p className="pb-4 text-balance">
            Pesquisando por <span className="font-medium">{filters.search}</span>
          </p>
        )}
        {hasNoResults && <p className="pb-6 text-xl">Sem resultados encontrados na sua busca.</p>}

        {instruments.length > 0 && (
          <ShopList>
            {instruments.map((instrument) => (
              <ShopItem
                key={instrument.id}
                instrument={instrument}
                action={renderAction?.(instrument)}
              />
            ))}
          </ShopList>
        )}
        {isFetching && (
          <ShopList>
            {Array.from({ length: CATALOG_PAGE_SIZE }, (_, index) => (
              <ItemSkeleton key={index} />
            ))}
          </ShopList>
        )}
        {isError && (
          <ErrorMessage
            title="Erro ao carregar instrumentos"
            className="justify-center"
            message={error?.message ?? 'Ocorreu um erro inesperado, volte mais tarde.'}
          />
        )}
        {hasNextPage && !isFetching && !isError && (
          <Button className="mx-auto block" onClick={() => void fetchNextPage()}>
            Carregar mais instrumentos
          </Button>
        )}
      </section>
    </>
  );
};
