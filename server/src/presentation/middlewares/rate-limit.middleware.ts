import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';
import {
  AUTH_RATE_LIMIT,
  PASSWORD_RESET_RATE_LIMIT,
  PAYMENT_RATE_LIMIT,
} from '../shared/constants/rate-limit.constants.ts';

/** Brute-force protection for credentials, costly e-mails and card payments. */
export class RateLimitMiddleware {
  readonly auth: RequestHandler;
  readonly passwordReset: RequestHandler;
  readonly payment: RequestHandler;

  /** @param isEnabled - False in tests, which make many requests in a row. */
  constructor(isEnabled: boolean) {
    const common = {
      standardHeaders: 'draft-8' as const,
      legacyHeaders: false,
      skip: () => !isEnabled,
    };

    this.auth = rateLimit({
      ...common,
      ...AUTH_RATE_LIMIT,
      message: {
        error: 'Muitas tentativas. Tente novamente em alguns minutos.',
        code: 'RATE_LIMITED',
      },
    });

    this.passwordReset = rateLimit({
      ...common,
      ...PASSWORD_RESET_RATE_LIMIT,
      message: { error: 'Muitos pedidos de redefinição. Tente mais tarde.', code: 'RATE_LIMITED' },
    });

    this.payment = rateLimit({
      ...common,
      ...PAYMENT_RATE_LIMIT,
      message: { error: 'Muitas tentativas de pagamento. Tente mais tarde.', code: 'RATE_LIMITED' },
    });
  }
}
