import type { Pagination } from '../../shared/interfaces/pagination.interface.ts';

export interface ReviewFilters extends Pagination {
  instrumentId: number;
}
