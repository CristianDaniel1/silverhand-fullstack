import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import type { PaginationDto } from '../../shared/dtos/pagination.dto.ts';

export interface GetOrdersDto extends PaginationDto {
  status?: OrderStatus;
}
