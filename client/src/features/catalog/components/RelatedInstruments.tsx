import type { ReactNode } from 'react';
import { ErrorMessage } from '@/shared/components/legacy-ui/ErrorMessage';
import type { Instrument } from '@/shared/interfaces/instrument.interface';
import { useInstruments } from '../hooks/queries/useInstruments';
import { CATALOG_CATEGORY_BY_CODE } from '../data/catalog-filters.data';
import { ShopItem } from './ShopItem';
import { ShopList } from './ShopList';

interface RelatedInstrumentsProps {
  instrument: Instrument;
  renderAction?: (instrument: Instrument) => ReactNode;
}

/** Other instruments of the same category. */
export const RelatedInstruments = ({ instrument, renderAction }: RelatedInstrumentsProps) => {
  const { instruments, isPending, isError, error } = useInstruments({
    category: CATALOG_CATEGORY_BY_CODE[instrument.category],
  });

  const relatedInstruments = instruments.filter((related) => related.id !== instrument.id);

  if (isPending) {
    return (
      <div className="flex justify-center padding-y">
        <span className="loader"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorMessage
        title="Erro ao carregar instrumentos"
        className="justify-center"
        message={error?.message ?? 'Ocorreu um erro inesperado, volte mais tarde.'}
      />
    );
  }

  return (
    <section className="max-container border-t border-t-secundary/20 padding-x">
      <h2 className="py-14 font-merry text-2xl font-light lg:text-3xl">
        Instrumentos Relacionados
      </h2>

      {relatedInstruments.length > 0 ? (
        <ShopList>
          {relatedInstruments.map((related) => (
            <ShopItem key={related.id} instrument={related} action={renderAction?.(related)} />
          ))}
        </ShopList>
      ) : (
        <p className="pt-6 pb-20 text-xl font-medium">Sem instrumentos relacionados disponíveis.</p>
      )}
    </section>
  );
};
