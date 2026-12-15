import { useParams } from 'react-router';
import { currencyFormatter } from '../utils/formatting.ts';
import { DetailsImage } from '../components/instrumentDetails/DetailsImage.tsx';
import { useInstrument } from '../hooks/queries/useInstrument.ts';
import { getLastNumberFromStr } from '../utils/stringFormatters.ts';
import { RelatedInstruments } from '../components/instrumentDetails/RelatedInstruments.tsx';
import type { InstrumentCategory } from '../types';
import { categoriesObj } from '../data.ts';
import { StarIcon } from '../components/icons/StarIcon.tsx';
import { PixIcon } from '../components/icons/PixIcon.tsx';
import { CreditCardIcon } from '../components/icons/CreditCardIcon.tsx';
import { useAddToCart } from '../hooks/mutations/useAddToCart.ts';
import { Button } from '../components/ui/Button.tsx';
import { calculateOriginalPrice } from '../utils/priceCalculator.ts';

const InstrumentDetails = () => {
  const params = useParams();
  const { mutate, isPending } = useAddToCart();

  const { data: instrument } = useInstrument({
    id: getLastNumberFromStr(params.instrumentId!),
  });

  function handleAddToCart() {
    if (instrument?.id) mutate({ instrumentId: instrument.id });
  }

  return (
    <>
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
                        {Array.from({ length: 5 }, (_, i) => (
                          <StarIcon className="text-amber-500" key={i} />
                        ))}
                      </div>
                    </div>
                    <div className="py-4">
                      <div className="text-lg font-semibold text-balance text-secundary/50 line-through">
                        {calculateOriginalPrice(instrument.price)}
                      </div>
                      <div className="text-2xl font-semibold text-balance text-amber-600 lg:text-3xl">
                        {currencyFormatter(instrument.price)}{' '}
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
                          {categoriesObj[instrument.category.toLowerCase()]}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-t-secundary/10 pt-4">
                    <p className="pb-2">Adicione no seu carrinho e faça já o seu pagamento</p>
                    <div className="flex gap-4 pb-4 font-medium text-secundary text-secundary/80">
                      <div className="flex items-center gap-2">
                        <PixIcon className="size-8" /> Pix
                      </div>
                      <div className="flex items-center gap-2">
                        <CreditCardIcon className="size-8" /> Cartão
                      </div>
                    </div>
                    <Button
                      bgColor
                      disabled={isPending}
                      onClick={handleAddToCart}
                      className="w-full"
                    >
                      {isPending ? 'Adicionando...' : 'Adicionar no carrinho'}
                    </Button>
                  </div>
                </div>
              </>
            )}
          </article>
        </section>
        {instrument && (
          <RelatedInstruments
            instrumentId={instrument.id}
            currentCategory={instrument.category.toLowerCase() as InstrumentCategory}
          />
        )}
      </main>
    </>
  );
};

export default InstrumentDetails;
