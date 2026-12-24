import { act, renderHook, waitFor } from '@testing-library/react';
import { delay, http, HttpResponse } from 'msw';
import { describe, expect, test, vi } from 'vitest';
import { VIA_CEP_URL } from '../constants/via-cep.constants';
import { server } from '../testing/msw/server';
import { useAddressLookup } from './useAddressLookup';

const SLOW_ZIP_CODE = '01310100';
const FAST_ZIP_CODE = '22041001';
const SLOW_ANSWER_MS = 80;

const answerEachZipCode = () =>
  server.use(
    http.get(`${VIA_CEP_URL}/:zipCode/json/`, async ({ params }) => {
      if (params.zipCode === SLOW_ZIP_CODE) await delay(SLOW_ANSWER_MS);
      return HttpResponse.json({
        logradouro: `Rua ${String(params.zipCode)}`,
        bairro: '',
        localidade: 'São Paulo',
        uf: 'SP',
      });
    }),
  );

const waitForSlowAnswer = () => act(() => delay(SLOW_ANSWER_MS * 2));

describe('useAddressLookup', () => {
  test('ignores the answer of a CEP that was replaced by another', async () => {
    answerEachZipCode();
    const handleAddress = vi.fn();
    const { result } = renderHook(() => useAddressLookup(handleAddress));

    act(() => void result.current.lookUp(SLOW_ZIP_CODE));
    act(() => void result.current.lookUp(FAST_ZIP_CODE));
    await waitFor(() => expect(result.current.status).toBe('found'));
    await waitForSlowAnswer();

    expect(handleAddress.mock.calls).toEqual([[`Rua ${FAST_ZIP_CODE}, São Paulo - SP`]]);
    expect(result.current.status).toBe('found');
  });

  test('keeps an address typed by hand while the lookup was running', async () => {
    answerEachZipCode();
    const handleAddress = vi.fn();
    const { result } = renderHook(() => useAddressLookup(handleAddress));

    act(() => void result.current.lookUp(SLOW_ZIP_CODE));
    expect(result.current.status).toBe('loading');
    act(() => result.current.cancelLookUp());
    await waitForSlowAnswer();

    expect(handleAddress).not.toHaveBeenCalled();
    expect(result.current.status).toBe('idle');
  });
});
