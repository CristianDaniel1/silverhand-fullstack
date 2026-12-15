import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { ImageStorage } from '../../application/ports/image-storage.port.ts';
import type { ImageUpload } from '../../application/ports/interfaces/image-upload.interface.ts';
import { EXTENSION_BY_MIME_TYPE } from '../constants/image.constants.ts';

/** Development fallback when Cloudinary is not configured: files are served by the API. */
export class LocalStorageAdapter implements ImageStorage {
  constructor(
    private readonly directory: string,
    private readonly publicBaseUrl: string,
  ) {}

  async upload({ buffer, mimeType, folder }: ImageUpload): Promise<string> {
    const extension = EXTENSION_BY_MIME_TYPE[mimeType] ?? 'bin';
    const fileName = `${randomUUID()}.${extension}`;
    const folderPath = join(this.directory, folder);

    await mkdir(folderPath, { recursive: true });
    await writeFile(join(folderPath, fileName), buffer);

    return `${this.publicBaseUrl}/${folder}/${fileName}`;
  }
}
