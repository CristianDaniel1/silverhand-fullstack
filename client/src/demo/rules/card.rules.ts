import { onlyDigits } from '@/shared/utils/mask.utils';
import { TEST_CARD_NUMBERS } from '../data/test-cards.data';

export interface DemoCardInput {
  number: string;
  holderName: string;
  expiry: string;
  cvv: string;
}

export interface DemoCardCharge {
  isApproved: boolean;
  last4: string;
  declineReason?: string;
}

/** Luhn checksum, the same check real card forms (and the API's fake gateway) make. */
const isValidCardNumber = (digits: string) => {
  if (digits.length < 13 || digits.length > 19) return false;
  const sum = [...digits].reverse().reduce((total, digit, index) => {
    const doubled = Number(digit) * (index % 2 ? 2 : 1);
    return total + (doubled > 9 ? doubled - 9 : doubled);
  }, 0);
  return sum % 10 === 0;
};

/** A card is valid until the end of its MM/YY month. */
const isExpired = (expiry: string) => {
  const [month, year] = expiry.split('/').map(Number);
  if (!month || year === undefined) return true;
  return new Date(2000 + year, month, 1) <= new Date();
};

/** Fake charge, as the API's FakePaymentGateway: valid cards pass, the test decline card fails. */
export const chargeCard = (card: DemoCardInput): DemoCardCharge => {
  const digits = onlyDigits(card.number);
  const last4 = digits.slice(-4);

  if (!isValidCardNumber(digits)) {
    return { isApproved: false, last4, declineReason: 'Número de cartão inválido' };
  }
  if (isExpired(card.expiry)) return { isApproved: false, last4, declineReason: 'Cartão vencido' };
  if (digits === TEST_CARD_NUMBERS.declined) {
    return { isApproved: false, last4, declineReason: 'Pagamento recusado pelo banco' };
  }
  return { isApproved: true, last4 };
};
