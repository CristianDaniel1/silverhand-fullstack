import { existsSync } from 'node:fs';
import { z } from 'zod';

const DEFAULT_ACCEPTED_ORIGINS = ['http://localhost:3000', 'http://localhost:5173'];

/**
 * Parses the accepted origins, given as a JSON array or a comma-separated list.
 * Stray wrapping quotes and a trailing semicolon (left by older templates) are tolerated.
 */
const parseOrigins = (rawOrigins: string): string[] => {
  const cleaned = rawOrigins
    .trim()
    .replace(/;$/, '')
    .replace(/^'(.*)'$/, '$1');

  if (cleaned.startsWith('[')) return JSON.parse(cleaned);

  return cleaned
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
};

/** Empty strings in .env files mean "not set". */
const optionalString = z
  .string()
  .optional()
  .transform((value) => value || undefined);

/** Shortest JWT secret accepted in production, in characters. */
const MIN_PRODUCTION_SECRET_LENGTH = 32;

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().default(3000),
    /** Public URL of the store (links in e-mails). */
    APP_URL: z.url().default('http://localhost:5173'),
    /** Public URL of this API (locally stored images). */
    API_PUBLIC_URL: z.url().optional(),
    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).optional(),
    /** On unless turned off; the end-to-end run makes many sign-ins from one address. */
    RATE_LIMIT_ENABLED: z.stringbool().optional(),
    ACCEPTED_ORIGINS: z
      .string()
      .optional()
      .transform((rawOrigins, context) => {
        if (!rawOrigins) return DEFAULT_ACCEPTED_ORIGINS;

        try {
          return z.array(z.url()).parse(parseOrigins(rawOrigins));
        } catch {
          context.addIssue({
            code: 'custom',
            message: 'ACCEPTED_ORIGINS must be a JSON array or a comma-separated list of URLs',
          });
          return z.NEVER;
        }
      }),
    POSTGRES_URL: z.string().min(1, 'POSTGRES_URL is required'),
    JWT_SEED: z.string().min(1, 'JWT_SEED is required'),
    // SMTP host/port (e.g. Mailpit) take precedence over a named service such as gmail.
    MAILER_HOST: optionalString,
    MAILER_PORT: z.coerce.number().int().positive().default(1025),
    MAILER_SERVICE: z.string().default(''),
    MAILER_EMAIL: z.email(),
    MAILER_SECRET_KEY: z.string().default(''),
    // Without Cloudinary, uploaded images are stored on disk and served by the API.
    CLOUDINARY_CLOUD_NAME: optionalString,
    CLOUDINARY_API_KEY: optionalString,
    CLOUDINARY_API_SECRET: optionalString,
    UPLOADS_DIR: z.string().default('uploads'),
  })
  .refine(
    ({ NODE_ENV, JWT_SEED }) =>
      NODE_ENV !== 'production' || JWT_SEED.length >= MIN_PRODUCTION_SECRET_LENGTH,
    {
      path: ['JWT_SEED'],
      message: `JWT_SEED must have at least ${MIN_PRODUCTION_SECRET_LENGTH} characters in production`,
    },
  );

// Tests load .env.test in tests/setup.ts instead.
if (process.env.NODE_ENV !== 'test' && existsSync('.env')) process.loadEnvFile();

const { success, error, data } = envSchema.safeParse(process.env);

if (!success) {
  console.error('Invalid environment variables:\n' + z.prettifyError(error));
  // Tests must fail loudly instead of killing the runner.
  if (process.env.NODE_ENV === 'test') throw error;
  process.exit(1);
}

export const envs = {
  ...data,
  API_PUBLIC_URL: data.API_PUBLIC_URL ?? `http://localhost:${data.PORT}`,
  LOG_LEVEL: data.LOG_LEVEL ?? (data.NODE_ENV === 'test' ? 'silent' : 'info'),
  RATE_LIMIT_ENABLED: data.RATE_LIMIT_ENABLED ?? data.NODE_ENV !== 'test',
};

export type Envs = typeof envs;
