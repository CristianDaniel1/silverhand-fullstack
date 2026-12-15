import { useState } from 'react';
import type { JohnnyContext } from '../data/johnny-lines.data';
import { pickJohnnyLine } from '../utils/johnny-line.utils';
import { readSessionSeed } from '../utils/session-seed.utils';

/** One of Johnny's lines for a context, stable for the whole visit. */
export const useJohnnyLine = (context: JohnnyContext): string => {
  const [seed] = useState(readSessionSeed);
  return pickJohnnyLine(context, seed);
};
