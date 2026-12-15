import type { ImageFile } from './image-file.interface.ts';

export interface ImageUpload extends ImageFile {
  /** Logical folder, such as "profiles" or "instruments". */
  folder: string;
}
