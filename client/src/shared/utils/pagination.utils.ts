/** Page number from the URL; anything invalid means the first page. */
export const readPage = (value: string | null): number => {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
};
