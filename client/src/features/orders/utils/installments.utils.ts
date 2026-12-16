import type { SelectOption } from '@/shared/components/ui/interfaces/select-option.interface';
import { formatCurrency } from '@/shared/utils/format.utils';

/**
 * Installment choices for a total, such as "3x de R$ 1.000,00 sem juros".
 *
 * @param total - Amount to split, in reais.
 * @param maxInstallments - Largest split the API allows for this total.
 */
export const installmentOptions = (total: number, maxInstallments: number): SelectOption[] =>
  Array.from({ length: maxInstallments }, (_, index) => {
    const installments = index + 1;
    const label =
      installments === 1
        ? `À vista, ${formatCurrency(total)}`
        : `${installments}x de ${formatCurrency(total / installments)} sem juros`;
    return { value: String(installments), label };
  });
