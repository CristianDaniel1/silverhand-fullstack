import { VIA_CEP_TIMEOUT_MS, VIA_CEP_URL } from '../constants/via-cep.constants';
import { ViaCepResponseSchema } from '../schemas/via-cep.response.schema';
import { onlyDigits } from '../utils/mask.utils';

/**
 * Street address of a CEP, such as "Avenida Paulista, Bela Vista, São Paulo - SP".
 * Only the CEP leaves the browser (to ViaCEP); nothing else about the user is sent.
 *
 * @param signal - Cancels the request.
 * @returns The address, or undefined when the CEP does not exist.
 */
export const fetchAddressByZipCode = async (
  zipCode: string,
  signal: AbortSignal,
): Promise<string | undefined> => {
  const response = await fetch(`${VIA_CEP_URL}/${onlyDigits(zipCode)}/json/`, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(VIA_CEP_TIMEOUT_MS)]),
  });
  if (!response.ok) throw new Error(`ViaCEP respondeu ${response.status}`);

  const body: unknown = await response.json();
  const viaCepAddress = ViaCepResponseSchema.parse(body);
  if ('erro' in viaCepAddress) return undefined;

  const { logradouro, bairro, localidade, uf } = viaCepAddress;
  const streetAndDistrict = [logradouro, bairro].filter(Boolean).join(', ');
  const city = `${localidade} - ${uf}`;
  return streetAndDistrict ? `${streetAndDistrict}, ${city}` : city;
};
