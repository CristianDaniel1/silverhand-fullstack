import type { OrderStatus } from '../../../domain/orders/constants/order-status.constants.ts';
import { InstrumentResponseDto } from '../../instruments/dtos/instrument-response.dto.ts';
import type { AdminSummary } from '../interfaces/admin-summary.interface.ts';

export class AdminSummaryResponseDto {
  private constructor(
    public readonly ordersByStatus: Record<OrderStatus, number>,
    /** Revenue in reais (paid, shipped and delivered orders). */
    public readonly revenue: number,
    public readonly lowStock: InstrumentResponseDto[],
  ) {}

  static fromSummary(summary: AdminSummary): AdminSummaryResponseDto {
    return new AdminSummaryResponseDto(
      summary.ordersByStatus,
      summary.revenue.toDecimal(),
      summary.lowStock.map((instrument) => InstrumentResponseDto.fromEntity(instrument)),
    );
  }
}
