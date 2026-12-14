import { rateLimit } from 'express-rate-limit';
import { NODE_ENV } from '../../config/envs.ts';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

const isTestEnvironment = () => NODE_ENV === 'test';

/** Limits brute-force attempts on login and registration. */
export const authRateLimit = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skip: isTestEnvironment,
  message: { error: 'Muitas tentativas. Tente novamente em alguns minutos.' },
});

/** Limits password reset e-mails, which are costly and abusable. */
export const passwordResetRateLimit = rateLimit({
  windowMs: ONE_HOUR_MS,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  skip: isTestEnvironment,
  message: {
    error: 'Muitos pedidos de redefinição. Tente novamente mais tarde.',
  },
});
