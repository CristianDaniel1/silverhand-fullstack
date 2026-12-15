import type { ImageUpload } from './interfaces/image-upload.interface.ts';

export abstract class ImageStorage {
  /** Stores an image and returns its public URL. */
  abstract upload(image: ImageUpload): Promise<string>;
}
