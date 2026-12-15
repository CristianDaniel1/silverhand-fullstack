import { formatCurrency } from '@/shared/utils/format.utils';
import { ADVERTISED_DISCOUNT_PERCENT } from '../constants/catalog.constants';

/**
 * Crossed "original" price shown above the real one, as the current layout does.
 *
 * @param discountedPrice - Real price in reais.
 */
export const formatOriginalPrice = (discountedPrice: number): string =>
  formatCurrency(discountedPrice / (1 - ADVERTISED_DISCOUNT_PERCENT / 100));
