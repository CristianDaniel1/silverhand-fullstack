import type { RequestHandler } from 'express';
import multer from 'multer';
import { CustomError } from '../../domain/shared/errors/custom.error.ts';
import {
  ACCEPTED_IMAGE_TYPES,
  IMAGE_FIELD,
  MAX_IMAGE_BYTES,
} from '../shared/constants/upload.constants.ts';

export class UploadMiddleware {
  /** Single image upload kept in memory (it goes straight to the image storage). */
  static singleImage(): RequestHandler {
    return multer({
      storage: multer.memoryStorage(),
      limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
      fileFilter: (req, file, callback) => {
        if (ACCEPTED_IMAGE_TYPES.includes(file.mimetype)) return callback(null, true);
        callback(CustomError.badRequest('INVALID_IMAGE', 'A imagem precisa ser PNG, JPEG ou WEBP'));
      },
    }).single(IMAGE_FIELD);
  }
}
