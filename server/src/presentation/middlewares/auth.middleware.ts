import type { NextFunction, Request, Response } from 'express';
import type { TokenService } from '../../application/ports/token.port.ts';
import { CustomError } from '../../domain/shared/errors/custom.error.ts';
import type { UserRepository } from '../../domain/users/repositories/user.repository.ts';
import { ACCESS_TOKEN_COOKIE } from '../auth/constants/auth-cookie.constants.ts';

export class AuthMiddleware {
  constructor(
    private readonly tokenService: TokenService,
    private readonly userRepository: UserRepository,
  ) {}

  private static readAccessToken(req: Request): string | undefined {
    const cookieToken: unknown = req.cookies?.[ACCESS_TOKEN_COOKIE];
    if (typeof cookieToken === 'string' && cookieToken) return cookieToken;

    const authorization = req.header('authorization');
    if (authorization?.startsWith('Bearer ')) return authorization.slice('Bearer '.length);
    return undefined;
  }

  private static invalidToken() {
    return CustomError.unauthorized('INVALID_TOKEN', 'Sessão expirada, faça login novamente');
  }

  /**
   * Loads the user into req.user when a valid access token is sent; otherwise goes on as a guest.
   * For public routes that show more to admins.
   */
  identifyUser = async (req: Request, res: Response, next: NextFunction) => {
    const token = AuthMiddleware.readAccessToken(req);
    const payload = token ? this.tokenService.verifyAccessToken(token) : null;
    const user = payload ? await this.userRepository.findById(payload.userId) : null;

    if (user) req.user = user;
    next();
  };

  /** Requires a valid access token (cookie or Bearer header) and loads the user into req.user. */
  validateJWT = async (req: Request, res: Response, next: NextFunction) => {
    const token = AuthMiddleware.readAccessToken(req);
    if (!token) throw CustomError.unauthorized('NOT_AUTHENTICATED', 'Faça login para continuar');

    const payload = this.tokenService.verifyAccessToken(token);
    if (!payload) throw AuthMiddleware.invalidToken();

    const user = await this.userRepository.findById(payload.userId);
    if (!user) throw AuthMiddleware.invalidToken();

    req.user = user;
    next();
  };
}
