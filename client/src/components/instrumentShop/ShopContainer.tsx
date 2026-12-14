import { useInstruments } from '../../hooks/queries/useInstruments.ts';
import { ShopItem } from './ShopItem.tsx';
import { ShopList } from './ShopList.tsx';

import img from '../../assets/cool-guitar.webp';
import { useFilterStore } from '../../store/filterStore.ts';
import { Filter } from './Filter.tsx';
import { useState } from 'react';
import { Search } from './Search.tsx';
import { ItemSkeleton } from './ItemSkeleton.tsx';
import { ErrorMessage } from '../ui/ErrorMessage.tsx';
import { Button } from '../ui/Button.tsx';

export const ShopContainer = () => {
  const [searchTerm, setSearchTerm] = useState<string | undefined>();

  const category = useFilterStore((state) => state.category);
  const stringNum = useFilterStore((state) => state.stringNum);
  const { instruments, fetchNextPage, hasNextPage, isPending, isFetchingNextPage, isError, error } =
    useInstruments({
      category,
      stringNum,
      search: searchTerm,
    });

  const instrumentsLength = instruments.length;
  const isFetching = isPending || isFetchingNextPage;

  return (
    <>
      <div className="relative flex h-28 flex-wrap items-center justify-between gap-6 bg-secundary sm:h-40 md:h-60">
        <img
          src={img}
          loading="lazy"
          alt="guitarra legal"
          className="h-full w-full object-cover opacity-40"
        />
        <h2 className="absolute w-full padding-y text-center font-merry text-2xl font-light text-white sm:text-3xl xl:text-4xl">
          Instrumentos de Cordas
        </h2>
      </div>
      <section id="shop" className="max-container min-h-[80vh] padding-x padding-y">
        <div className="mb-12 flex flex-col flex-wrap gap-6 border-b border-b-secundary/10 md:justify-between md:pb-8 lg:flex-row">
          <Search setSearchTerm={setSearchTerm} />
          <Filter currentStringNum={stringNum} currentCateg={category} />
        </div>
        {searchTerm && (
          <p className="pb-4 text-balance">
            Pesquisando por <span className="font-medium">{searchTerm}</span>
          </p>
        )}
        {!isFetching && !isError && !instrumentsLength && (
          <p className="pb-6 text-xl">Sem resultados encontrados na sua busca.</p>
        )}

        {instrumentsLength > 0 && (
          <ShopList>
            {instruments.map((instrument) => {
              if (instrument)
                return (
                  <ShopItem
                    key={instrument.id}
                    id={instrument.id}
                    price={instrument.price}
                    name={instrument.name}
                    image={instrument.image}
                    stringNum={instrument.stringNum}
                    category={instrument.category}
                    quant={instrument.quant}
                  />
                );
            })}
          </ShopList>
        )}
        {isFetching && (
          <ShopList>
            {Array.from({ length: 8 }, (_, i) => (
              <ItemSkeleton key={i} />
            ))}
          </ShopList>
        )}
        {isError && (
          <ErrorMessage
            title="Erro ao carregar instrumentos"
            className="justify-center"
            message={error?.message || 'Ocorreu um erro inesperado, volte mais tarde.'}
          />
        )}
        {hasNextPage && !isFetching && !isError && (
          <Button
            className="mx-auto block"
            onClick={() => {
              void fetchNextPage();
            }}
          >
            Carregar mais instrumentos
          </Button>
        )}
      </section>
    </>
  );
};
