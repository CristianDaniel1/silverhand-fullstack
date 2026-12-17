import type {
  ArchivedFilter,
  InstrumentCategory,
  InstrumentSort,
} from '../../../domain/instruments/constants/instrument.constants.ts';
import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';

export interface GetInstrumentsDto extends PaginationDto {
  category?: InstrumentCategory;
  stringNum?: number;
  brand?: string;
  search?: string;
  /** Minimum price in reais. */
  minPrice?: number;
  /** Maximum price in reais. */
  maxPrice?: number;
  featured?: boolean;
  sort: InstrumentSort;
  /** Only admins may ask for archived instruments; the controller enforces it. */
  archived: ArchivedFilter;
}
