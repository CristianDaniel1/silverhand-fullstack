import type { Request, Response } from 'express';
import { AdminSummaryResponseDto } from '../../application/admin/dtos/admin-summary-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import type { AdminUseCases } from './interfaces/admin-use-cases.interface.ts';

export class AdminController extends BaseController {
  constructor(private readonly useCases: AdminUseCases) {
    super();
  }

  getSummary = async (req: Request, res: Response) => {
    const summary = await this.useCases.getAdminSummary.execute();
    res.status(200).json(AdminSummaryResponseDto.fromSummary(summary));
  };
}
