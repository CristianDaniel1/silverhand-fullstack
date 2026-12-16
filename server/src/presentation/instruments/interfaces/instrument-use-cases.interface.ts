import type {
  AddInstrumentImageUseCase,
  ArchiveInstrumentUseCase,
  CreateInstrumentUseCase,
  GetCatalogFacetsUseCase,
  GetInstrumentUseCase,
  GetInstrumentsUseCase,
  RestoreInstrumentUseCase,
  UpdateInstrumentUseCase,
} from '../../../application/instruments/use-cases/index.ts';

export interface InstrumentUseCases {
  getInstruments: GetInstrumentsUseCase;
  getCatalogFacets: GetCatalogFacetsUseCase;
  getInstrument: GetInstrumentUseCase;
  createInstrument: CreateInstrumentUseCase;
  updateInstrument: UpdateInstrumentUseCase;
  addInstrumentImage: AddInstrumentImageUseCase;
  archiveInstrument: ArchiveInstrumentUseCase;
  restoreInstrument: RestoreInstrumentUseCase;
}
