import type { AccessTokenPayload } from './interfaces/access-token-payload.interface.ts';

export abstract class TokenService {
  /** Short-lived signed token that authenticates requests. */
  abstract signAccessToken(payload: AccessTokenPayload): string;
  abstract verifyAccessToken(token: string): AccessTokenPayload | null;
  /** Long random token for refresh sessions and password resets (sent to the client once). */
  abstract generateOpaqueToken(): string;
  /** One-way hash under which opaque tokens are stored. */
  abstract hashToken(token: string): string;
}
