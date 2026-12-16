import { useState } from 'react';
import { fetchAddressByZipCode } from '../api/via-cep.api';
import { ZIP_CODE_LENGTH } from '../constants/via-cep.constants';
import type { AddressLookupStatus } from '../interfaces/address-lookup-status.interface';
import { onlyDigits } from '../utils/mask.utils';

/**
 * Fills an address from its CEP. When ViaCEP fails or does not know the CEP, the status
 * says so and the address stays as the user typed it.
 *
 * @param onAddressFound - Receives the address, such as a form's `setValue`.
 */
export const useAddressLookup = (onAddressFound: (address: string) => void) => {
  const [status, setStatus] = useState<AddressLookupStatus>('idle');

  /** Looks the CEP up once it is complete; earlier calls are ignored. */
  const lookUp = async (zipCode: string) => {
    if (onlyDigits(zipCode).length !== ZIP_CODE_LENGTH) return;

    setStatus('loading');
    try {
      const address = await fetchAddressByZipCode(zipCode);
      if (!address) {
        setStatus('not-found');
        return;
      }
      onAddressFound(address);
      setStatus('found');
    } catch {
      // Typing the address by hand is always possible, so a failed lookup is not an error.
      setStatus('failed');
    }
  };

  return { status, lookUp };
};
