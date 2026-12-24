import { z } from 'zod';
import { MAX_INTEGER } from '../constants/number.constants.ts';
import { fieldError } from './field-error.ts';

/**
 * Numeric id sent in a JSON body.
 *
 * @param label - Name of the field in the messages, such as "Instrument id".
 */
export const idSchema = (label: string) =>
  z
    .number(fieldError(`${label} is required`, `${label} must be a number`))
    .int()
    .positive()
    .max(MAX_INTEGER);

/** Numeric id that arrives as text in the URL. See idSchema. */
export const idParamSchema = (label: string) =>
  z.coerce
    .number(fieldError(`${label} is required`, `${label} must be a number`))
    .int()
    .positive()
    .max(MAX_INTEGER);
