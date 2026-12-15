import type { Pagination } from '../../shared/interfaces/pagination.interface.ts';

export interface UserFilters extends Pagination {
  search?: string;
}
