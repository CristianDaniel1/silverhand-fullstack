interface StockLine {
  instrumentId: number;
}

/**
 * Orders lines by instrument. Every transaction that changes the stock of several instruments
 * follows this order, so two of them never wait for each other (deadlock).
 */
export const sortByInstrument = <Line extends StockLine>(lines: readonly Line[]): Line[] =>
  lines.toSorted((first, second) => first.instrumentId - second.instrumentId);
