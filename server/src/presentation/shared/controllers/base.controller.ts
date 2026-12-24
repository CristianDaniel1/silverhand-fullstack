import type { Request } from 'express';
import type { ImageFile } from '../../../application/ports/interfaces/image-file.interface.ts';
import { CustomError } from '../../../domain/shared/errors/custom.error.ts';
import type { UserEntity } from '../../../domain/users/entities/user.entity.ts';
import { IMAGE_FIELD } from '../constants/upload.constants.ts';
import { matchesImageType } from '../utils/image-signature.util.ts';

/** Helpers shared by the controllers. Failures are handled by the error handler middleware. */
export abstract class BaseController {
  /** The user loaded by AuthMiddleware; only call it on authenticated routes. */
  protected getAuthenticatedUser(req: Request): UserEntity {
    if (!req.user) throw CustomError.unauthorized('NOT_AUTHENTICATED', 'Faça login para continuar');
    return req.user;
  }

  /** The image sent by UploadMiddleware.singleImage. */
  protected getUploadedImage(req: Request): ImageFile {
    if (!req.file) {
      throw CustomError.badRequest('IMAGE_REQUIRED', `Envie uma imagem no campo "${IMAGE_FIELD}"`);
    }
    if (!matchesImageType(req.file.buffer, req.file.mimetype)) {
      throw CustomError.badRequest('INVALID_IMAGE', 'O arquivo enviado não é uma imagem válida');
    }
    return { buffer: req.file.buffer, mimeType: req.file.mimetype };
  }
}
