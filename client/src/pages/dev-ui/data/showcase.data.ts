import type { SelectOption } from '@/shared/components/ui/interfaces/select-option.interface';
import { JOHNNY_LINES, type JohnnyContext } from '@/shared/data/johnny-lines.data';

/** Options of the Select example. */
export const CATEGORY_OPTIONS: SelectOption[] = [
  { value: 'GUITARRA', label: 'Guitarra' },
  { value: 'CONTRABAIXO', label: 'Contrabaixo' },
  { value: 'VIOLAO', label: 'Violão' },
];

/** Every context of Johnny's lines, in the order of the line bank. */
export const JOHNNY_CONTEXTS = Object.keys(JOHNNY_LINES) as JohnnyContext[];
