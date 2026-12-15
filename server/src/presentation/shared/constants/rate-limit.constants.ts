/** Login, registration and session refresh attempts per window. */
export const AUTH_RATE_LIMIT = { windowMs: 15 * 60 * 1000, limit: 20 };

/** Password reset e-mails per window. */
export const PASSWORD_RESET_RATE_LIMIT = { windowMs: 60 * 60 * 1000, limit: 5 };
