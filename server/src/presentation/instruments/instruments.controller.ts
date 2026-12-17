import type { Request, Response } from 'express';
import { CatalogFacetsResponseDto } from '../../application/instruments/dtos/catalog-facets-response.dto.ts';
import { InstrumentResponseDto } from '../../application/instruments/dtos/instrument-response.dto.ts';
import { PaginationResponseDto } from '../../application/shared/dtos/pagination-response.dto.ts';
import { BaseController } from '../shared/controllers/base.controller.ts';
import { IdNumberParamsSchema } from '../shared/schemas/id-number.validator.ts';
import type { InstrumentUseCases } from './interfaces/instrument-use-cases.interface.ts';
import { CreateInstrumentSchema } from './schemas/create-instrument.validator.ts';
import { GetInstrumentsQuerySchema } from './schemas/get-instruments.validator.ts';
import {
  IdOrSlugParamsSchema,
  InstrumentImageParamsSchema,
} from './schemas/instrument-params.validator.ts';
import { UpdateInstrumentSchema } from './schemas/update-instrument.validator.ts';

export class InstrumentsController extends BaseController {
  constructor(private readonly useCases: InstrumentUseCases) {
    super();
  }

  getInstruments = async (req: Request, res: Response) => {
    const query = GetInstrumentsQuerySchema.parse(req.query);
    // Archived instruments are an admin concern; the store never sees them.
    const archived = req.user?.isAdmin ? query.archived : 'exclude';
    const page = await this.useCases.getInstruments.execute({ ...query, archived });

    res
      .status(200)
      .json(PaginationResponseDto.fromPage(page, query, InstrumentResponseDto.fromEntity));
  };

  getCatalogFacets = async (req: Request, res: Response) => {
    const facets = await this.useCases.getCatalogFacets.execute();
    res.status(200).json(CatalogFacetsResponseDto.fromFacets(facets));
  };

  getInstrument = async (req: Request, res: Response) => {
    const { idOrSlug } = IdOrSlugParamsSchema.parse(req.params);
    const instrument = await this.useCases.getInstrument.execute(idOrSlug, {
      includeArchived: Boolean(req.user?.isAdmin),
    });

    res.status(200).json(InstrumentResponseDto.fromEntity(instrument));
  };

  createInstrument = async (req: Request, res: Response) => {
    const dto = CreateInstrumentSchema.parse(req.body);
    const instrument = await this.useCases.createInstrument.execute(dto);

    res.status(201).json(InstrumentResponseDto.fromEntity(instrument));
  };

  updateInstrument = async (req: Request, res: Response) => {
    const { id } = IdNumberParamsSchema.parse(req.params);
    const dto = UpdateInstrumentSchema.parse(req.body);
    const instrument = await this.useCases.updateInstrument.execute(id, dto);

    res.status(200).json(InstrumentResponseDto.fromEntity(instrument));
  };

  addInstrumentImage = async (req: Request, res: Response) => {
    const { id } = IdNumberParamsSchema.parse(req.params);
    const image = this.getUploadedImage(req);
    const instrument = await this.useCases.addInstrumentImage.execute(id, image);

    res.status(201).json(InstrumentResponseDto.fromEntity(instrument));
  };

  removeInstrumentImage = async (req: Request, res: Response) => {
    const { id, imageId } = InstrumentImageParamsSchema.parse(req.params);
    const instrument = await this.useCases.removeInstrumentImage.execute(id, imageId);

    res.status(200).json(InstrumentResponseDto.fromEntity(instrument));
  };

  archiveInstrument = async (req: Request, res: Response) => {
    const { id } = IdNumberParamsSchema.parse(req.params);
    const instrument = await this.useCases.archiveInstrument.execute(id);

    res.status(200).json(InstrumentResponseDto.fromEntity(instrument));
  };

  restoreInstrument = async (req: Request, res: Response) => {
    const { id } = IdNumberParamsSchema.parse(req.params);
    const instrument = await this.useCases.restoreInstrument.execute(id);

    res.status(200).json(InstrumentResponseDto.fromEntity(instrument));
  };
}
