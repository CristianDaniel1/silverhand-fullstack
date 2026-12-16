/** Only the digits of a text, such as "01311-000" → "01311000". */
export const onlyDigits = (text: string): string => text.replace(/\D/g, '');

/** Applies a pattern where each "9" is a digit, stopping where the digits end. */
const applyPattern = (text: string, pattern: string): string => {
  const digits = onlyDigits(text);
  let masked = '';
  let digitIndex = 0;

  for (const patternCharacter of pattern) {
    if (digitIndex >= digits.length) break;
    if (patternCharacter === '9') {
      masked += digits.charAt(digitIndex);
      digitIndex += 1;
    } else {
      masked += patternCharacter;
    }
  }

  return masked;
};

/** "12345678909" → "123.456.789-09". */
export const maskCpf = (text: string): string => applyPattern(text, '999.999.999-99');

/** "01311000" → "01311-000". */
export const maskZipCode = (text: string): string => applyPattern(text, '99999-999');

/** Landline "(11) 3333-4444" or mobile "(11) 99999-8888", by the number of digits. */
export const maskPhone = (text: string): string => {
  const isMobile = onlyDigits(text).length > 10;
  return applyPattern(text, isMobile ? '(99) 99999-9999' : '(99) 9999-9999');
};

/** Card number in groups of four: "4242 4242 4242 4242". */
export const maskCardNumber = (text: string): string =>
  applyPattern(text, '9999 9999 9999 9999 999');

/** Card expiry "MM/AA". */
export const maskCardExpiry = (text: string): string => applyPattern(text, '99/99');

/**
 * Change handler that masks an input as the user types, for react-hook-form's
 * `register(name, { onChange })` (the form then reads the masked value).
 */
export const maskOnChange =
  (mask: (text: string) => string) =>
  (event: { target: HTMLInputElement }): void => {
    event.target.value = mask(event.target.value);
  };
