import type { InstrumentImage } from '../../../domain/instruments/interfaces/instrument-image.interface.ts';

export class InstrumentImageResponseDto {
  private constructor(
    public readonly id: number,
    public readonly url: string,
    public readonly alt: string | null,
  ) {}

  static fromImage(image: InstrumentImage): InstrumentImageResponseDto {
    return new InstrumentImageResponseDto(image.id, image.url, image.alt);
  }
}
