import { BUDGET_PRICE_RANGES, LEVEL_SORTS } from '../data/tone-finder.data';
import type { CatalogFilters } from '../interfaces/catalog-filters.interface';
import type { ToneFinderAnswers } from '../interfaces/tone-finder.interface';

/** Bassists into heavy music usually want the low B string. */
const HEAVY_BASS_STRINGS = 5;

/**
 * Turns the quiz answers into catalog filters.
 *
 * @param answers - The four answers of the quiz.
 * @returns Filters for `catalogPath`, so the result is a shareable catalog link.
 */
export const toneFinderFilters = ({
  instrument,
  style,
  level,
  budget,
}: ToneFinderAnswers): CatalogFilters => {
  const isHeavyBass = instrument === 'contrabaixo' && style === 'pesado';

  return {
    category: instrument,
    ...(isHeavyBass && { stringNum: HEAVY_BASS_STRINGS }),
    ...BUDGET_PRICE_RANGES[budget],
    sort: LEVEL_SORTS[level],
  };
};
