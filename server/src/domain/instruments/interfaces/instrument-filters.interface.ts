import type { Pagination } from '../../shared/interfaces/pagination.interface.ts';
import type { Money } from '../../shared/value-objects/money.value-object.ts';
import type {
  ArchivedFilter,
  InstrumentCategory,
  InstrumentSort,
} from '../constants/instrument.constants.ts';

export interface InstrumentFilters extends Pagination {
  category?: InstrumentCategory;
  stringNum?: number;
  brand?: string;
  search?: string;
  minPrice?: Money;
  maxPrice?: Money;
  featured?: boolean;
  sort: InstrumentSort;
  archived: ArchivedFilter;
}
