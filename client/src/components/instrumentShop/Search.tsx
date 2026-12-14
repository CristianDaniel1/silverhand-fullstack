import { useRef, type ChangeEvent, type FormEvent } from 'react';
import { MagnifyingGlassIcon } from '../icons/MagnifyingGlassIcon.tsx';

interface SearchProps {
  setSearchTerm: React.Dispatch<React.SetStateAction<string | undefined>>;
}

export const Search = ({ setSearchTerm }: SearchProps) => {
  const resetForm = useRef<HTMLFormElement>(null);
  const lastChange = useRef<number | null>(null);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (lastChange.current) clearTimeout(lastChange.current);

    lastChange.current = setTimeout(() => {
      lastChange.current = null;
      setSearchTerm(event.target.value);
    }, 500);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const search = formData.get('search') as string;

    if (!search) setSearchTerm(undefined);

    if (lastChange.current && search) {
      setSearchTerm(search);
      clearTimeout(lastChange.current);
    }
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full md:w-[24rem]" ref={resetForm}>
      <div>
        <label className="inline-block pb-3">Busque o seu instrumento</label>
        <div className="flex">
          <input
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
