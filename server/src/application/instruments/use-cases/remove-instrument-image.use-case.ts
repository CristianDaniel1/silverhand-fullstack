import type { InstrumentEntity } from '../../../domain/instruments/entities/instrument.entity.ts';
import type { InstrumentRepository } from '../../../domain/instruments/repositories/instrument.repository.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';

export interface RemoveInstrumentImageUseCase {
  execute(id: number, imageId: number): Promise<InstrumentEntity>;
}

/** Takes an image out of the gallery. The stored file is kept: past orders may still show it. */
export class RemoveInstrumentImage implements RemoveInstrumentImageUseCase {
  constructor(private readonly instrumentRepository: InstrumentRepository) {}

  async execute(id: number, imageId: number): Promise<InstrumentEntity> {
    const instrument = await this.instrumentRepository.findById(id);
    if (!instrument) {
      throw CustomError.notFound('INSTRUMENT_NOT_FOUND', 'Instrumento não encontrado');
    }

    const hasImage = instrument.images.some((image) => image.id === imageId);
    if (!hasImage) throw CustomError.notFound('IMAGE_NOT_FOUND', 'Imagem não encontrada');

    return this.instrumentRepository.removeImage(id, imageId);
  }
}
