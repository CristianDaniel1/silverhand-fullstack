import type {
  AddInstrumentImageUseCase,
  ArchiveInstrumentUseCase,
  CreateInstrumentUseCase,
  GetBrandsUseCase,
  GetInstrumentUseCase,
  GetInstrumentsUseCase,
  RestoreInstrumentUseCase,
  UpdateInstrumentUseCase,
} from '../../../application/instruments/use-cases/index.ts';

export interface InstrumentUseCases {
  getInstruments: GetInstrumentsUseCase;
  getBrands: GetBrandsUseCase;
  getInstrument: GetInstrumentUseCase;
  createInstrument: CreateInstrumentUseCase;
  updateInstrument: UpdateInstrumentUseCase;
  addInstrumentImage: AddInstrumentImageUseCase;
  archiveInstrument: ArchiveInstrumentUseCase;
  restoreInstrument: RestoreInstrumentUseCase;
}
