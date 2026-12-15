import { Money } from '../../domain/shared/value-objects/money.value-object.ts';
import type { Prisma } from '../../generated/prisma/client.ts';

/** Converts between Money and the DECIMAL(10,2) columns. */
export class MoneyMapper {
  static fromDecimal(decimal: Prisma.Decimal): Money {
    return Money.fromDecimal(decimal.toString());
  }

  static toDecimalString(money: Money): string {
    return money.toDecimal().toFixed(2);
  }
}
