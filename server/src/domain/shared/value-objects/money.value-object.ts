import { CustomError } from '../errors/custom.error.ts';

/**
 * Amount of money in BRL, stored as integer cents so arithmetic never accumulates float errors.
 */
export class Money {
  static readonly ZERO = new Money(0);

  private constructor(public readonly cents: number) {}

  /** @param cents - Non-negative integer amount in cents. */
  static fromCents(cents: number): Money {
    if (!Number.isSafeInteger(cents) || cents < 0) {
      throw CustomError.badRequest('INVALID_AMOUNT', `Valor monetário inválido: ${cents}`);
    }
    return new Money(cents);
  }

  /** @param amount - Amount in reais, such as 5661.9 or the string "5661.90" from the database. */
  static fromDecimal(amount: number | string): Money {
    return Money.fromCents(Math.round(Number(amount) * 100));
  }

  static sum(amounts: Money[]): Money {
    return amounts.reduce((total, amount) => total.add(amount), Money.ZERO);
  }

  add(other: Money): Money {
    return new Money(this.cents + other.cents);
  }

  /** Subtracts, never going below zero (a discount cannot make a total negative). */
  subtract(other: Money): Money {
    return new Money(Math.max(0, this.cents - other.cents));
  }

  multiply(quantity: number): Money {
    if (!Number.isInteger(quantity) || quantity < 0) {
      throw CustomError.badRequest('INVALID_QUANTITY', `Quantidade inválida: ${quantity}`);
    }
    return new Money(this.cents * quantity);
  }

  /** @param percent - Percentage such as 10 for 10%; the result is rounded to the nearest cent. */
  percentage(percent: number): Money {
    return new Money(Math.round((this.cents * percent) / 100));
  }

  /** Splits into `parts` installments; the first one absorbs the rounding remainder. */
  split(parts: number): Money[] {
    const base = Math.floor(this.cents / parts);
    const remainder = this.cents - base * parts;
    return Array.from(
      { length: parts },
      (_, index) => new Money(index === 0 ? base + remainder : base),
    );
  }

  isGreaterThanOrEqual(other: Money): boolean {
    return this.cents >= other.cents;
  }

  equals(other: Money): boolean {
    return this.cents === other.cents;
  }

  /** Amount in reais, as exposed by the API and stored in DECIMAL(10,2) columns. */
  toDecimal(): number {
    return this.cents / 100;
  }
}
