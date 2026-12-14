import type { Request, Response } from 'express';
import { CreateInstrumentDto } from '../../application/instruments/dtos/create-Instrument.dto.ts';
import { UpdateInstrumentDto } from '../../application/instruments/dtos/update-instrument.dto.ts';
import type { InstrumentRepository } from '../../domain/repositories/instrument.repository.ts';
import {
  CreateInstrument,
  DeleteInstrument,
  GetInstrument,
  GetInstruments,
  UpdateInstrument,
} from '../../application/instruments/use-cases/index.ts';
import { ControllerHandleError } from '../../shared/errors/handle-custom.error.ts';
import { PaginationDto } from '../../application/instruments/dtos/pagination.dto.ts';

export class InstrumentController extends ControllerHandleError {
  constructor(private readonly instrumentRepository: InstrumentRepository) {
    super();
  }

  public getInstruments = async (req: Request, res: Response) => {
    const { page = 1, limit = 10, category, stringNum, search } = req.query;

    const paginationDto = PaginationDto.createFromQuery({
      page,
      limit,
      category,
      stringNum,
      search,
    });

    try {
      const instruments = await new GetInstruments(this.instrumentRepository).execute(
        paginationDto,
      );
      res.json(instruments);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public getInstrumentById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    try {
      const instrument = await new GetInstrument(this.instrumentRepository).execute(id);
      res.json(instrument);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public createInstrument = async (req: Request, res: Response) => {
    const instrumentDto = CreateInstrumentDto.create(req.body);

    try {
      const instrument = await new CreateInstrument(this.instrumentRepository).execute(
        instrumentDto,
      );
      res.status(201).json(instrument);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public updateInstrument = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const updatedInstrumentDto = UpdateInstrumentDto.create({
      ...req.body,
      id,
    });

    try {
      const instrument = await new UpdateInstrument(this.instrumentRepository).execute(
        updatedInstrumentDto,
      );
      res.json(instrument);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };

  public deleteInstrument = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    try {
      const instrument = await new DeleteInstrument(this.instrumentRepository).execute(id);
      res.json(instrument);
    } catch (error: unknown) {
      this.handleError(res, error);
    }
  };
}
