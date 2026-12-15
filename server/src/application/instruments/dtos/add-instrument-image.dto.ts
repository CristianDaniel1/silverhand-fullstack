import type { ImageFile } from '../../ports/interfaces/image-file.interface.ts';

export interface AddInstrumentImageDto extends ImageFile {
  alt?: string;
}
