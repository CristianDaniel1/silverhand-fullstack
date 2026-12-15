import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { ImageStorage } from '../../ports/image-storage.port.ts';
import type { AddInstrumentImageDto } from '../dtos/add-instrument-image.dto.ts';

export interface AddInstrumentImageUseCase {
  execute(id: number, dto: AddInstrumentImageDto): Promise<InstrumentEntity>;
}

/** Uploads an image and appends it to the end of the gallery. */
export class AddInstrumentImage implements AddInstrumentImageUseCase {
  constructor(
    private readonly instrumentRepository: InstrumentRepository,
    private readonly imageStorage: ImageStorage,
  ) {}

  async execute(id: number, { alt, ...image }: AddInstrumentImageDto): Promise<InstrumentEntity> {
    const instrument = await this.instrumentRepository.findById(id);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const url = await this.imageStorage.upload({ ...image, folder: 'instruments' });
    return this.instrumentRepository.addImage(id, { url, alt });
  }
}
