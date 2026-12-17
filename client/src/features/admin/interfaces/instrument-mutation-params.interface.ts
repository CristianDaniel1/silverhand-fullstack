import type { InstrumentBody } from './instrument-body.interface';

export interface UpdateInstrumentParams {
  id: number;
  instrument: InstrumentBody;
}

export interface InstrumentImageUpload {
  instrumentId: number;
  image: File;
}

export interface InstrumentImageRemoval {
  instrumentId: number;
  imageId: number;
}
