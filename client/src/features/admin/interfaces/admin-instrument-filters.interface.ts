import type { InstrumentCategoryCode } from '@/shared/interfaces/instrument.interface';

/** Whether the admin sees instruments for sale, archived ones or both. */
export type ArchivedFilter = 'exclude' | 'only' | 'include';

/** Filters of the admin instruments table. */
export interface AdminInstrumentFilters {
  search?: string;
  category?: InstrumentCategoryCode;
  archived: ArchivedFilter;
  page: number;
}
