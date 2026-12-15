import { JOHNNY_SEED_STORAGE_KEY } from '../constants/johnny.constants';

/** Seed used when sessionStorage is not available (private mode, blocked storage). */
const FALLBACK_SEED = 'silverhand';

/** Random seed kept for the whole visit, so Johnny's lines vary between visits but not within one. */
export const readSessionSeed = (): string => {
  try {
    const storedSeed = sessionStorage.getItem(JOHNNY_SEED_STORAGE_KEY);
    if (storedSeed) return storedSeed;

    const newSeed = crypto.randomUUID();
    sessionStorage.setItem(JOHNNY_SEED_STORAGE_KEY, newSeed);
    return newSeed;
  } catch {
    return FALLBACK_SEED;
  }
};
