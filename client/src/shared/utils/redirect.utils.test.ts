import { describe, expect, test } from 'vitest';
import { loginRouteReturningTo, safeReturnPath } from './redirect.utils';

describe('redirect utils', () => {
  test('accepts only paths inside the store', () => {
    expect(safeReturnPath('/checkout?passo=pagamento')).toBe('/checkout?passo=pagamento');
    expect(safeReturnPath('/instrumentos/guitarra#avaliacoes')).toBe(
      '/instrumentos/guitarra#avaliacoes',
    );
    expect(safeReturnPath('//evil.example')).toBeUndefined();
    expect(safeReturnPath('/\\evil.example')).toBeUndefined();
    expect(safeReturnPath('/\t/evil.example')).toBeUndefined();
    expect(safeReturnPath('https://evil.example')).toBeUndefined();
    expect(safeReturnPath(null)).toBeUndefined();
  });

  test('builds the login link with the encoded return path', () => {
    expect(loginRouteReturningTo('/checkout?passo=revisao')).toBe(
      '/login?voltar=%2Fcheckout%3Fpasso%3Drevisao',
    );
  });
});
