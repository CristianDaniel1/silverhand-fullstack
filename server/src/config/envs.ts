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

const envSchema = z.object({
  PORT: z.number({ coerce: true }).default(3000),
  PUBLIC_PATH: z.string().default('public'),
  ACCEPTED_ORIGINS: z
    .string()
    .optional()
    .transform((rawOrigins, context) => {
      if (!rawOrigins) return DEFAULT_ACCEPTED_ORIGINS;

      try {
        return z.array(z.string().url()).parse(parseOrigins(rawOrigins));
      } catch {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: 'ACCEPTED_ORIGINS must be a JSON array or a comma-separated list of URLs',
        });
        return z.NEVER;
      }
    }),
  POSTGRES_URL: z.string(),
  POSTGRES_USER: z.string().default('postgres'),
  POSTGRES_PORT: z.number({ coerce: true }).default(5432),
  POSTGRES_PASSWORD: z.string().min(1, 'postgres password is required'),
  POSTGRES_DB: z.string().min(1, 'database name is required'),
  // SMTP host/port (e.g. Mailpit) take precedence over a named service such as gmail.
  MAILER_HOST: z.string().optional(),
  MAILER_PORT: z.number({ coerce: true }).int().positive().default(1025),
  MAILER_SERVICE: z.string().default(''),
  MAILER_EMAIL: z.string().email(),
  MAILER_SECRET_KEY: z.string().default(''),
  CLOUDINARY_API_KEY: z.string(),
  CLOUDINARY_API_SECRET: z.string(),
  CLOUDINARY_CLOUD_NAME: z.string(),
  JWT_SEED: z.string().min(1, 'JWT SEED is required'),
  NODE_ENV: z.string(),
});

// Tests run inside Jest's sandboxed process.env and load .env.test in setupTests.ts.
if (process.env.NODE_ENV !== 'test' && existsSync('.env')) process.loadEnvFile();

const { success, error, data } = envSchema.safeParse(process.env);

if (!success) {
  if (process.env.NODE_ENV !== 'test') {
    console.error('Error envs:', error.format());
    process.exit(1);
  } else {
    console.warn('Warning: invalid envs during test:', error.format());
  }
}

export const {
  PORT,
  PUBLIC_PATH,
  ACCEPTED_ORIGINS,
  POSTGRES_URL,
  POSTGRES_USER,
  POSTGRES_PORT,
  POSTGRES_PASSWORD,
  POSTGRES_DB,
  MAILER_HOST,
  MAILER_PORT,
  MAILER_SERVICE,
  MAILER_EMAIL,
  MAILER_SECRET_KEY,
  CLOUDINARY_API_KEY,
  CLOUDINARY_API_SECRET,
  CLOUDINARY_CLOUD_NAME,
  JWT_SEED,
  NODE_ENV,
} = data!;
