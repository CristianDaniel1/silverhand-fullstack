import { useState } from 'react';
import type { JohnnyContext } from '../data/johnny-lines';
import { pickJohnnyLine } from '../utils/pick-johnny-line';
import { readSessionSeed } from '../utils/session-seed';

/** One of Johnny's lines for a context, stable for the whole visit. */
export const useJohnnyLine = (context: JohnnyContext): string => {
  const [seed] = useState(readSessionSeed);
  return pickJohnnyLine(context, seed);
};
