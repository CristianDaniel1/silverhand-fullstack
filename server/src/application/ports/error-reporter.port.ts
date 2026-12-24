/** Records unexpected failures that do not reach the client. */
export abstract class ErrorReporter {
  /** @param context - What was being done, such as "orders: expire pending". */
  abstract report(context: string, error: unknown): void;
}
