/** "Nenhuma avaliação", "1 avaliação" or "12 avaliações". */
export const reviewCountLabel = (count: number): string => {
  if (!count) return 'Nenhuma avaliação';
  return count === 1 ? '1 avaliação' : `${count} avaliações`;
};
