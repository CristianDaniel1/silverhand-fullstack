import type { Logger } from 'pino';
import type { ErrorReporter } from '../../application/ports/error-reporter.port.ts';

export class PinoErrorReporterAdapter implements ErrorReporter {
  constructor(private readonly logger: Logger) {}

  report(context: string, error: unknown): void {
    this.logger.error({ err: error }, context);
  }
}
