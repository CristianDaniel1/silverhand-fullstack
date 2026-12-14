import type { CookieOptions, Response } from 'express';
import { NODE_ENV } from './envs.ts';
import { ACCESS_TOKEN_COOKIE, ACCESS_TOKEN_MAX_AGE_MS } from './auth.constants.ts';

const baseCookieOptions = (): CookieOptions => ({
  httpOnly: true,
  sameSite: 'strict',
  secure: NODE_ENV === 'production',
});

export class CookieParserAdapter {
  static generateCookie(token: string, res: Response) {
    res.cookie(ACCESS_TOKEN_COOKIE, token, {
      ...baseCookieOptions(),
      maxAge: ACCESS_TOKEN_MAX_AGE_MS,
    });
  }

  static generateCookieWithOptions(
    name: string,
    token: string,
    res: Response,
    options: {
      maxAge?: number;
    },
  ) {
    res.cookie(name, token, {
      ...baseCookieOptions(),
      maxAge: options.maxAge,
    });
  }

  /** Clears a cookie using the same attributes it was created with. */
  static clearCookie(name: string, res: Response) {
    res.clearCookie(name, baseCookieOptions());
  }
}
