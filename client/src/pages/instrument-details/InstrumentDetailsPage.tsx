import { useParams } from 'react-router';
import { AddToCartButton, useAddToCart } from '@/features/cart';
import {
  CATEGORY_LABELS,
  DetailsImage,
  formatOriginalPrice,
  instrumentIdFromParam,
  RelatedInstruments,
  useInstrument,
} from '@/features/catalog';
import { CreditCardIcon } from '@/shared/components/icons/CreditCardIcon';
import { PixIcon } from '@/shared/components/icons/PixIcon';
import { StarIcon } from '@/shared/components/icons/StarIcon';
import { Button } from '@/shared/components/legacy-ui/Button';
import { formatCurrency } from '@/shared/utils/format.utils';

/** Product page. The route loader has already cached the instrument. */
export const InstrumentDetailsPage = () => {
  const { instrumentId = '' } = useParams();
  const { data: instrument } = useInstrument(instrumentIdFromParam(instrumentId));
  const { mutate: addToCart, isPending: isAdding } = useAddToCart();

  return (
    <main className="relative overflow-x-clip">
      <section className="max-container padding-y sm:padding-x">
        <article className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-20">
          {instrument && (
            <>
              <DetailsImage
                key={instrument.id}
                image={instrument.image ?? ''}
                name={instrument.name}
              />
              <div className="padding-x py-6 md:py-8 md:pr-12 md:pl-0 lg:py-14 lg:pr-20">
                <div className="grid gap-4 pb-4">
                  <div>
                    <h2 className="text-3xl">{instrument.name}</h2>
                    <div className="flex items-center pt-4" aria-hidden="true">
                      {Array.from({ length: 5 }, (_, index) => (
                        <StarIcon className="text-amber-500" key={index} />
                      ))}
                    </div>
                  </div>
                  <div className="py-4">
                    <div className="text-lg font-semibold text-balance text-secundary/50 line-through">
                      {formatOriginalPrice(instrument.price)}
                    </div>
                    <div className="text-2xl font-semibold text-balance text-amber-600 lg:text-3xl">
                      {formatCurrency(instrument.price)}{' '}
                      <span className="text-sm font-medium text-secundary/70">À vista</span>{' '}
                      <span className="text-sm font-medium text-secundary/50">
                        (com 10% de desconto)
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="pb-4 font-medium tracking-wider text-secundary">Detalhes:</h3>
                  <div className="grid grid-cols-1 gap-4 pb-6 sm:grid-cols-2">
                    <div className="border border-secundary/20 px-4 py-3">
                      Número de Cordas:{' '}
                      <span className="font-medium text-primary">{instrument.stringNum}</span>
                    </div>
                    <div className="border border-secundary/20 px-4 py-3">
                      Categoria:{' '}
                      <span className="font-medium text-primary capitalize">
                        {CATEGORY_LABELS[instrument.category]}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="border-t border-t-secundary/10 pt-4">
                  <p className="pb-2">Adicione no seu carrinho e faça já o seu pagamento</p>
                  <div className="flex gap-4 pb-4 font-medium text-secundary/80">
                    <div className="flex items-center gap-2">
                      <PixIcon className="size-8" /> Pix
                    </div>
                    <div className="flex items-center gap-2">
                      <CreditCardIcon className="size-8" /> Cartão
                    </div>
                  </div>
                  <Button
                    bgColor
                    disabled={isAdding}
                    onClick={() => addToCart(instrument.id)}
                    className="w-full"
                  >
                    {isAdding ? 'Adicionando...' : 'Adicionar no carrinho'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </article>
      </section>
      {instrument && (
        <RelatedInstruments
          instrument={instrument}
          renderAction={(related) => <AddToCartButton instrumentId={related.id} />}
        />
      )}
    </main>
  );
};
