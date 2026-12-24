import { createHash, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { ACCESS_TOKEN_TTL_SECONDS } from '../../application/auth/constants/auth.constants.ts';
import type { AccessTokenPayload } from '../../application/ports/interfaces/access-token-payload.interface.ts';
import type { TokenService } from '../../application/ports/token.port.ts';
import { JWT_ALGORITHM, OPAQUE_TOKEN_BYTES } from '../constants/security.constants.ts';

export class JwtAdapter implements TokenService {
  constructor(private readonly secret: string) {}

  signAccessToken({ userId }: AccessTokenPayload): string {
    return jwt.sign({ sub: userId }, this.secret, {
      algorithm: JWT_ALGORITHM,
      expiresIn: ACCESS_TOKEN_TTL_SECONDS,
    });
  }

  verifyAccessToken(token: string): AccessTokenPayload | null {
    try {
      const payload = jwt.verify(token, this.secret, { algorithms: [JWT_ALGORITHM] });
      if (typeof payload === 'string' || !payload.sub) return null;
      return { userId: payload.sub };
    } catch {
      // Expired or tampered tokens are simply not authenticated.
      return null;
    }
  }

  generateOpaqueToken(): string {
    return randomBytes(OPAQUE_TOKEN_BYTES).toString('base64url');
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }
}
