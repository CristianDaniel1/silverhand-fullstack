import { describe, expect, test } from 'vitest';
import {
  maskCardExpiry,
  maskCardNumber,
  maskCpf,
  maskPhone,
  maskZipCode,
  onlyDigits,
} from './mask.utils';

describe('mask utils', () => {
  test('formats complete values', () => {
    expect(maskCpf('12345678909')).toBe('123.456.789-09');
    expect(maskZipCode('01311000')).toBe('01311-000');
    expect(maskCardNumber('4242424242424242')).toBe('4242 4242 4242 4242');
    expect(maskCardExpiry('1230')).toBe('12/30');
  });

  test('formats while the user types, without trailing separators', () => {
    expect(maskCpf('1234')).toBe('123.4');
    expect(maskZipCode('01311')).toBe('01311');
    expect(maskCardExpiry('1')).toBe('1');
  });

  test('tells landlines from mobile phones', () => {
    expect(maskPhone('1133334444')).toBe('(11) 3333-4444');
    expect(maskPhone('11999998888')).toBe('(11) 99999-8888');
  });

  test('ignores what is not a digit, including pasted masks', () => {
    expect(maskCpf('123.456.789-09 ')).toBe('123.456.789-09');
    expect(onlyDigits('(11) 99999-8888')).toBe('11999998888');
    expect(maskZipCode('abc')).toBe('');
  });
});
