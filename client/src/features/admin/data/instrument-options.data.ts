import type { SelectOption } from '@/shared/components/ui/interfaces/select-option.interface';
import { CATEGORY_LABELS } from '@/shared/data/instrument-categories.data';
import type { ArchivedFilter } from '../interfaces/admin-instrument-filters.interface';

export const CATEGORY_OPTIONS: SelectOption[] = Object.entries(CATEGORY_LABELS).map(
  ([value, label]) => ({ value, label }),
);

export const ARCHIVED_FILTERS: readonly ArchivedFilter[] = ['exclude', 'only', 'include'];

export const ARCHIVED_OPTIONS: SelectOption[] = [
  { value: 'exclude', label: 'À venda' },
  { value: 'only', label: 'Arquivados' },
  { value: 'include', label: 'Todos' },
] satisfies { value: ArchivedFilter; label: string }[];
