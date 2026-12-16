import { http, HttpResponse } from 'msw';
import { VIA_CEP_URL } from '../../constants/via-cep.constants';

/** ViaCEP answering a known CEP with Avenida Paulista. */
export const viaCepFound = http.get(`${VIA_CEP_URL}/:zipCode/json/`, () =>
  HttpResponse.json({
    logradouro: 'Avenida Paulista',
    bairro: 'Bela Vista',
    localidade: 'São Paulo',
    uf: 'SP',
  }),
);

/** ViaCEP out of the air. */
export const viaCepDown = http.get(`${VIA_CEP_URL}/:zipCode/json/`, () => HttpResponse.error());
