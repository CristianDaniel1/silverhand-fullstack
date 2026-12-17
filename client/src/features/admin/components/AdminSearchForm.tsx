import { useId, type FormEvent } from 'react';
import { MagnifyingGlassIcon } from '@/shared/components/icons/MagnifyingGlassIcon';
import { Button } from '@/shared/components/ui/Button';
import { Input } from '@/shared/components/ui/Input';

interface AdminSearchFormProps {
  label: string;
  placeholder: string;
  defaultValue?: string;
  onSearch: (search?: string) => void;
}

/** Search box of an admin table; the term goes to the URL when submitted. */
export const AdminSearchForm = ({
  label,
  placeholder,
  defaultValue,
  onSearch,
}: AdminSearchFormProps) => {
  const inputId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const search = new FormData(event.currentTarget).get('search');
    onSearch(typeof search === 'string' ? search.trim() || undefined : undefined);
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="flex items-end gap-2">
      <Input
        id={inputId}
        name="search"
        type="search"
        label={label}
        placeholder={placeholder}
        defaultValue={defaultValue}
        fieldClassName="sm:w-72"
      />
      <Button type="submit" variant="secondary" aria-label="Buscar">
        <MagnifyingGlassIcon className="size-5" />
      </Button>
    </form>
  );
};
