import type { ErrorReporter } from '../../application/ports/error-reporter.port.ts';
import type { ExpirePendingOrdersUseCase } from '../../application/orders/use-cases/expire-pending-orders.use-case.ts';

const RUN_INTERVAL_MS = 5 * 60 * 1000;

/** Expires unpaid orders when the API starts and every few minutes after that. */
export class ExpirePendingOrdersJob {
  private timer?: NodeJS.Timeout;

  constructor(
    private readonly expirePendingOrders: ExpirePendingOrdersUseCase,
    private readonly errorReporter: ErrorReporter,
  ) {}

  start() {
    void this.run();
    this.timer = setInterval(() => void this.run(), RUN_INTERVAL_MS);
  }

  stop() {
    clearInterval(this.timer);
  }

  private async run(): Promise<void> {
    try {
      await this.expirePendingOrders.execute();
    } catch (error) {
      this.errorReporter.report('orders: expire pending orders', error);
    }
  }
}
