import { CURRENCY_CODE, CURRENCY_LOCALE } from '../constants/format.constants';

/** "R$ 5.661,90" */
export const formatCurrency = (amount: number): string =>
  amount.toLocaleString(CURRENCY_LOCALE, { style: 'currency', currency: CURRENCY_CODE });

/** Date and time in the browser's locale, such as "15/12/2026, 14:30:00". */
export const formatDateTime = (date: string | Date): string => new Date(date).toLocaleString();

/** Date in the browser's locale, such as "15/12/2026". */
export const formatDate = (date: string | Date): string => new Date(date).toLocaleDateString();

/** Date with the month name, such as "15 de dez. de 2026". */
export const formatDateLong = (date: string | Date): string =>
  new Date(date).toLocaleDateString(navigator.language, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/** Date with the month name and time, such as "15 de dez. de 2026, 14:30". */
export const formatDateTimeLong = (date: string | Date): string =>
  new Date(date).toLocaleString(navigator.language, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

/** Rating with one decimal place, such as "4,5". */
export const formatRating = (rating: number): string =>
  rating.toLocaleString(CURRENCY_LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
