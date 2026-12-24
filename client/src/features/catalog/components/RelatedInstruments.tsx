import type { ReactNode } from 'react';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useRelatedInstruments } from '../hooks/queries/useRelatedInstruments';
import { RELATED_INSTRUMENTS_COUNT } from '../constants/catalog.constants';
import { InstrumentCard } from './InstrumentCard';
import { InstrumentCardSkeleton } from './InstrumentCardSkeleton';
import { InstrumentGrid } from './InstrumentGrid';

interface RelatedInstrumentsProps {
  instrument: Instrument;
  renderAction?: (instrument: Instrument) => ReactNode;
}

/** Other instruments of the same category. Hidden when there are none or they fail to load. */
export const RelatedInstruments = ({ instrument, renderAction }: RelatedInstrumentsProps) => {
  const { data: relatedInstruments, isPending } = useRelatedInstruments(instrument);

  if (!isPending && !relatedInstruments?.length) return null;

  return (
    <section aria-labelledby="related-title" className="flex flex-col gap-6">
      <h2 id="related-title" className="font-display text-3xl text-ink">
        Da mesma família
      </h2>
      <InstrumentGrid className="lg:grid-cols-4 lg:gap-4">
        {isPending &&
          Array.from({ length: RELATED_INSTRUMENTS_COUNT }, (_, index) => (
            <InstrumentCardSkeleton key={index} />
          ))}
        {relatedInstruments?.map((related) => (
          <InstrumentCard key={related.id} instrument={related} action={renderAction?.(related)} />
        ))}
      </InstrumentGrid>
    </section>
  );
};
