import { v2 as cloudinary } from 'cloudinary';
import type { ImageStorage } from '../../application/ports/image-storage.port.ts';
import type { ImageUpload } from '../../application/ports/interfaces/image-upload.interface.ts';
import type { CloudinaryConfig } from '../interfaces/cloudinary-config.interface.ts';

export class CloudinaryAdapter implements ImageStorage {
  constructor(config: CloudinaryConfig) {
    cloudinary.config({
      cloud_name: config.cloudName,
      api_key: config.apiKey,
      api_secret: config.apiSecret,
    });
  }

  async upload({ buffer, mimeType, folder }: ImageUpload): Promise<string> {
    const dataUri = `data:${mimeType};base64,${buffer.toString('base64')}`;
    const result = await cloudinary.uploader.upload(dataUri, { folder: `silverhand/${folder}` });
    return result.secure_url;
  }
}
