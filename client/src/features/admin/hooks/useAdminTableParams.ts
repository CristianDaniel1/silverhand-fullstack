import { useSearchParams } from 'react-router';
import { PAGE_PARAM } from '@/shared/constants/routes.constants';

/**
 * Reads and writes the filters of an admin table in the URL. Changing a filter goes back
 * to the first page; changing the page keeps the filters.
 */
export const useAdminTableParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const setFilter = (name: string, value?: string) =>
    setSearchParams((params) => {
      if (value) params.set(name, value);
      else params.delete(name);
      params.delete(PAGE_PARAM);
      return params;
    });

  const setPage = (page: number) =>
    setSearchParams((params) => {
      params.set(PAGE_PARAM, String(page));
      return params;
    });

  return { searchParams, setFilter, setPage };
};
