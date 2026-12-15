import { describe, expect, test } from 'vitest';
import { CustomError } from '../../src/domain/shared/errors/custom.error.ts';
import { Money } from '../../src/domain/shared/value-objects/money.value-object.ts';

describe('Money', () => {
  test('keeps cents exact where floats would drift', () => {
    const total = Money.fromDecimal(0.1).add(Money.fromDecimal(0.2));
    expect(total.cents).toBe(30);
    expect(total.toDecimal()).toBe(0.3);
  });

  test('reads database decimal strings', () => {
    expect(Money.fromDecimal('5661.90').cents).toBe(566190);
  });

  test('multiplies by quantities and sums lists', () => {
    const lineTotal = Money.fromDecimal(1160.1).multiply(3);
    expect(Money.sum([lineTotal, Money.fromDecimal(9.7)]).toDecimal()).toBe(3490);
  });

  test('rounds percentages to the nearest cent', () => {
    expect(Money.fromCents(999).percentage(10).cents).toBe(100);
  });

  test('never goes negative when subtracting', () => {
    expect(Money.fromCents(100).subtract(Money.fromCents(500)).cents).toBe(0);
  });

  test('splits into installments that add up to the total', () => {
    const installments = Money.fromCents(1000).split(3);
    expect(installments.map((installment) => installment.cents)).toEqual([334, 333, 333]);
  });

  test('rejects negative or fractional cents', () => {
    expect(() => Money.fromCents(-1)).toThrow(CustomError);
    expect(() => Money.fromCents(1.5)).toThrow(CustomError);
  });
});
