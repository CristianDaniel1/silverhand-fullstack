/** JSON-LD with "<" escaped, so a product text can never close the script tag. */
export const serializeJsonLd = (data: object): string =>
  JSON.stringify(data).replace(/</g, '\\u003c');
