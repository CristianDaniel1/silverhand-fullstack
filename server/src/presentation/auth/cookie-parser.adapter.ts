import type { CookieOptions, Request, Response } from 'express';
import { ACCESS_TOKEN_TTL_SECONDS } from '../../application/auth/constants/auth.constants.ts';
import type { IssuedTokensDto } from '../../application/auth/dtos/issued-tokens.dto.ts';
import { ACCESS_TOKEN_COOKIE, REFRESH_TOKEN_COOKIE } from './constants/auth-cookie.constants.ts';
import type { CookieConfig } from './interfaces/cookie-config.interface.ts';

/** Session cookies: httpOnly and same-site, so scripts and other sites cannot use them. */
export class CookieParserAdapter {
  constructor(private readonly config: CookieConfig) {}

  setAuthCookies(res: Response, tokens: IssuedTokensDto) {
    res.cookie(ACCESS_TOKEN_COOKIE, tokens.accessToken, {
      ...this.baseOptions,
      maxAge: ACCESS_TOKEN_TTL_SECONDS * 1000,
    });
    res.cookie(REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      ...this.baseOptions,
      path: this.config.refreshPath,
      expires: tokens.refreshTokenExpiresAt,
    });
  }

  clearAuthCookies(res: Response) {
    res.clearCookie(ACCESS_TOKEN_COOKIE, this.baseOptions);
    res.clearCookie(REFRESH_TOKEN_COOKIE, { ...this.baseOptions, path: this.config.refreshPath });
  }

  readRefreshToken(req: Request): string | undefined {
    const token: unknown = req.cookies?.[REFRESH_TOKEN_COOKIE];
    return typeof token === 'string' ? token : undefined;
  }

  private get baseOptions(): CookieOptions {
    return { httpOnly: true, sameSite: 'strict', secure: this.config.isSecure };
  }
}
