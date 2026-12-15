import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';

export interface GetUsersDto extends PaginationDto {
  search?: string;
}
