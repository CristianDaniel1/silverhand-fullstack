import type { SelectOption } from '@/shared/components/ui/interfaces/select-option.interface';
import { ORDER_STATUS_LABELS } from './order-status.data';

/** Options of the status filter of the admin orders table. */
export const ORDER_STATUS_OPTIONS: SelectOption[] = Object.entries(ORDER_STATUS_LABELS).map(
  ([value, label]) => ({ value, label }),
);
