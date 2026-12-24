import { useEffect, useRef, useState } from 'react';
import { fetchAddressByZipCode } from '../api/via-cep.api';
import { ZIP_CODE_LENGTH } from '../constants/via-cep.constants';
import type { AddressLookupStatus } from '../interfaces/address-lookup-status.interface';
import { reportError } from '../lib/report-error';
import { onlyDigits } from '../utils/mask.utils';

/**
 * Fills an address from its CEP. When ViaCEP fails or does not know the CEP, the status
 * says so and the address stays as the user typed it.
 *
 * @param onAddressFound - Receives the address, such as a form's `setValue`.
 */
export const useAddressLookup = (onAddressFound: (address: string) => void) => {
  const [status, setStatus] = useState<AddressLookupStatus>('idle');
  const currentLookup = useRef<AbortController | undefined>(undefined);

  useEffect(() => () => currentLookup.current?.abort(), []);

  /** Drops the lookup in progress, so it cannot replace an address typed by hand. */
  const cancelLookUp = () => {
    currentLookup.current?.abort();
    currentLookup.current = undefined;
    setStatus((current) => (current === 'loading' ? 'idle' : current));
  };

  /** Looks the CEP up once it is complete. A new CEP replaces the lookup in progress. */
  const lookUp = async (zipCode: string) => {
    cancelLookUp();
    if (onlyDigits(zipCode).length !== ZIP_CODE_LENGTH) return;

    const lookup = new AbortController();
    currentLookup.current = lookup;
    setStatus('loading');
    try {
      const address = await fetchAddressByZipCode(zipCode, lookup.signal);
      if (lookup.signal.aborted) return;
      if (!address) {
        setStatus('not-found');
        return;
      }
      onAddressFound(address);
      setStatus('found');
    } catch (error) {
      if (lookup.signal.aborted) return;
      reportError('address: look the CEP up', error);
      setStatus('failed');
    }
  };

  return { status, lookUp, cancelLookUp };
};
