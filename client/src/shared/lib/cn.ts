import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Joins class names, dropping falsy ones, and lets later Tailwind classes win over earlier ones.
 *
 * @param classes - Class names, arrays or `{ className: condition }` objects.
 */
export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes));
