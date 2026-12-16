/** ViaCEP, a free public API that turns a CEP into a street address. */
export const VIA_CEP_URL = 'https://viacep.com.br/ws';

/** A lookup slower than this gives up, and the address is typed by hand. */
export const VIA_CEP_TIMEOUT_MS = 5000;

/** Digits of a complete CEP. */
export const ZIP_CODE_LENGTH = 8;
