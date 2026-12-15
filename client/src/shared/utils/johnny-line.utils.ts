import { JOHNNY_LINES, type JohnnyContext } from '../data/johnny-lines.data';

/** Small string hash (FNV-1a), enough to spread contexts over the available lines. */
const hashText = (text: string) => {
  let hash = 2166136261;
  for (const character of text) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

/**
 * Picks one of Johnny's lines for a context. The same seed always gives the same line,
 * so the text does not change between renders.
 *
 * @param context - Where the line is shown, such as "emptyCart".
 * @param seed - Value that varies per visit.
 */
export const pickJohnnyLine = (context: JohnnyContext, seed: string): string => {
  const lines = JOHNNY_LINES[context];
  const index = hashText(`${seed}:${context}`) % lines.length;
  return lines[index] ?? lines[0];
};
