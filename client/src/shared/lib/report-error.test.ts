import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { ApiError } from './api-error';
import { reportRequestError } from './report-error';

describe('reportRequestError', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test.each([
    ['a crash', new Error('boom')],
    ['a server failure', new ApiError('', 500)],
    ['a lost connection', new ApiError('', 0)],
    ['a response out of contract', new ApiError('', 200, 'INVALID_RESPONSE')],
  ])('reports %s', (_description, error) => {
    reportRequestError('query: cart', error);

    expect(console.error).toHaveBeenCalledWith('[query: cart]', error);
  });

  test('stays quiet when the API refuses the request', () => {
    reportRequestError('query: session', new ApiError('Faça login', 401));

    expect(console.error).not.toHaveBeenCalled();
  });
});
