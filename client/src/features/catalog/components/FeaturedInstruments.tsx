import type { ReactNode } from 'react';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useFeaturedInstruments } from '../hooks/queries/useFeaturedInstruments';
import { FEATURED_INSTRUMENTS_COUNT } from '../constants/catalog.constants';
import { InstrumentCard } from './InstrumentCard';
import { InstrumentCardSkeleton } from './InstrumentCardSkeleton';
import { InstrumentGrid } from './InstrumentGrid';

interface FeaturedInstrumentsProps {
  renderAction?: (instrument: Instrument) => ReactNode;
}

/** "Escolhas do Johnny": the featured instruments. Hidden when there are none. */
export const FeaturedInstruments = ({ renderAction }: FeaturedInstrumentsProps) => {
  const { data: instruments, isPending } = useFeaturedInstruments();

  if (!isPending && !instruments?.length) return null;

  return (
    <InstrumentGrid className="lg:grid-cols-3 xl:grid-cols-3">
      {isPending &&
        Array.from({ length: FEATURED_INSTRUMENTS_COUNT }, (_, index) => (
          <InstrumentCardSkeleton key={index} />
        ))}
      {instruments?.map((instrument) => (
        <InstrumentCard
          key={instrument.id}
          instrument={instrument}
          action={renderAction?.(instrument)}
        />
      ))}
    </InstrumentGrid>
  );
};
