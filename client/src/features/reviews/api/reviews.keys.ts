/** Query keys of the reviews. Everything of one instrument shares its prefix. */
export const reviewKeys = {
  all: ['reviews'] as const,
  instrument: (instrumentId: number) => [...reviewKeys.all, instrumentId] as const,
  list: (instrumentId: number) => [...reviewKeys.instrument(instrumentId), 'list'] as const,
  /** Reviews the signed-in user wrote (profile). */
  authored: () => [...reviewKeys.all, 'authored'] as const,
  mine: (instrumentId: number) => [...reviewKeys.instrument(instrumentId), 'mine'] as const,
};
