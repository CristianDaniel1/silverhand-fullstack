import { useRef, type ChangeEvent, type FormEvent } from 'react';
import { MagnifyingGlassIcon } from '@/shared/components/icons/MagnifyingGlassIcon';
import { SEARCH_DEBOUNCE_MS } from '../constants/catalog.constants';

interface SearchProps {
  /** Undefined clears the search. */
  onSearch: (search?: string) => void;
}

export const Search = ({ onSearch }: SearchProps) => {
  const pendingSearch = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPendingSearch = () => {
    if (pendingSearch.current) clearTimeout(pendingSearch.current);
    pendingSearch.current = null;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const search = event.target.value;
    cancelPendingSearch();
    pendingSearch.current = setTimeout(() => {
      pendingSearch.current = null;
      onSearch(search || undefined);
    }, SEARCH_DEBOUNCE_MS);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    cancelPendingSearch();

    const formData = new FormData(event.currentTarget);
    const search = String(formData.get('search') ?? '').trim();
    onSearch(search || undefined);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="w-full md:w-[24rem]" role="search">
      <div>
        <label htmlFor="catalog-search" className="inline-block pb-3">
          Busque o seu instrumento
        </label>
        <div className="flex">
          <input
            id="catalog-search"
            type="search"
            name="search"
            placeholder="Pesquisar"
            className="block w-full border border-secundary/20 bg-transparent px-4 py-2 focus-within:outline-gray-200 focus-within:outline-solid"
            onChange={handleChange}
          />
          <button
            className="border-2 border-primary px-4 py-2 text-primary duration-200 hover:border-transparent hover:bg-primary hover:text-secundary active:border-primary active:bg-white active:text-primary"
            aria-label="realizar busca"
          >
            <MagnifyingGlassIcon />
          </button>
        </div>
      </div>
    </form>
  );
};
