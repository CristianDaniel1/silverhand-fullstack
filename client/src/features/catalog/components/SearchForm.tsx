import type { FormEvent } from 'react';
import { MagnifyingGlassIcon } from '@/shared/components/icons/MagnifyingGlassIcon';
import type { Surface } from '@/shared/interfaces/surface.interface';
import { cn } from '@/shared/lib/cn';

interface SearchFormProps {
  /** Undefined clears the search. */
  onSearch: (search?: string) => void;
  defaultValue?: string;
  surface?: Surface;
  className?: string;
  /** Distinguishes the header and the mobile menu fields. */
  id: string;
}

/** Instrument search: name, brand or model. */
export const SearchForm = ({
  onSearch,
  defaultValue,
  surface = 'dark',
  className,
  id,
}: SearchFormProps) => {
  const isDark = surface === 'dark';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const search = String(formData.get('search') ?? '').trim();
    onSearch(search || undefined);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        Buscar instrumentos
      </label>
      <input
        id={id}
        type="search"
        name="search"
        key={defaultValue}
        defaultValue={defaultValue}
        placeholder="Buscar guitarra, marca, modelo…"
        className={cn(
          'h-10 w-full rounded-control border pr-11 pl-3 text-sm transition-colors',
          'focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ember',
          isDark
            ? 'border-stage-raised bg-stage text-bone placeholder:text-chrome/70'
            : 'border-line bg-paper text-ink placeholder:text-smoke',
        )}
      />
      <button
        type="submit"
        aria-label="Buscar"
        className={cn(
          'absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-control transition-colors',
          'focus-visible:outline-2 focus-visible:outline-ember',
          isDark ? 'text-chrome hover:text-ember' : 'text-smoke hover:text-ember-deep',
        )}
      >
        <MagnifyingGlassIcon className="size-5" />
      </button>
    </form>
  );
};
