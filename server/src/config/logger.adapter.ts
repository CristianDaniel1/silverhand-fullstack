import { pino, type Logger } from 'pino';
import type { LoggerConfig } from './interfaces/logger-config.interface.ts';

/** Structured JSON logs; human-readable in development. Secrets are never printed. */
export class LoggerAdapter {
  static create({ level, isPretty }: LoggerConfig): Logger {
    return pino({
      level,
      redact: {
        paths: [
          'req.headers.cookie',
          'req.headers.authorization',
          'res.headers["set-cookie"]',
          '*.password',
          '*.card',
        ],
        censor: '[redacted]',
      },
      ...(isPretty && {
        transport: {
          target: 'pino-pretty',
          options: { translateTime: 'HH:MM:ss', ignore: 'pid,hostname' },
        },
      }),
    });
  }
}
