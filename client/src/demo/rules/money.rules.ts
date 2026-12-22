/** Reais to integer cents, so sums and percentages do not drift like floats. */
export const toCents = (reais: number) => Math.round(reais * 100);

export const toReais = (cents: number) => cents / 100;

/** `percent`% of an amount in cents, rounded to the cent (as the API's Money does). */
export const percentOf = (cents: number, percent: number) => Math.round((cents * percent) / 100);
