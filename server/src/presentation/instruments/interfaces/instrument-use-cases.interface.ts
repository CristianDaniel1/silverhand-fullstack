import type {
  AddInstrumentImageUseCase,
  ArchiveInstrumentUseCase,
  CreateInstrumentUseCase,
  GetCatalogFacetsUseCase,
  GetInstrumentUseCase,
  GetInstrumentsUseCase,
  RemoveInstrumentImageUseCase,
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
  removeInstrumentImage: RemoveInstrumentImageUseCase;
  archiveInstrument: ArchiveInstrumentUseCase;
  restoreInstrument: RestoreInstrumentUseCase;
}
