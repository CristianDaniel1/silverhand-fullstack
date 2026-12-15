import { FALLBACK_JOHNNY_SEED, JOHNNY_SEED_STORAGE_KEY } from '../constants/johnny.constants';

/** Random seed kept for the whole visit, so Johnny's lines vary between visits but not within one. */
export const readSessionSeed = (): string => {
  try {
    const storedSeed = sessionStorage.getItem(JOHNNY_SEED_STORAGE_KEY);
    if (storedSeed) return storedSeed;

    const newSeed = crypto.randomUUID();
    sessionStorage.setItem(JOHNNY_SEED_STORAGE_KEY, newSeed);
    return newSeed;
  } catch {
    return FALLBACK_JOHNNY_SEED;
  }
};
