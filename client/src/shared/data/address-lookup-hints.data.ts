import type { AddressLookupStatus } from '../interfaces/address-lookup-status.interface';

/** Hint of the address field for each CEP lookup outcome. */
export const ADDRESS_LOOKUP_HINTS: Record<AddressLookupStatus, string | undefined> = {
  idle: 'Digite o CEP que a gente preenche o endereço.',
  loading: 'Buscando o endereço…',
  found: 'Confira e complete com o número e o complemento.',
  'not-found': 'Não achamos esse CEP. Preencha o endereço manualmente.',
  failed: 'Não deu para buscar o CEP agora. Preencha o endereço manualmente.',
};
