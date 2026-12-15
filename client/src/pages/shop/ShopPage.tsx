import { AddToCartButton } from '@/features/cart';
import { CATALOG_SECTION_ID, ShopContainer } from '@/features/catalog';
import { STYLE_TILES } from './data/style-tiles.data';
import { HeroSlider } from './HeroSlider';
import { TILE_LABEL_CLASSES } from './styles/shop-page.styles';

export const ShopPage = () => (
  <main className="relative overflow-x-clip">
    <div className="min-h-screen">
      <HeroSlider />
      <section className="max-container px-0 padding-y sm:padding-x">
        <h2 className="underline-visual relative translate-x-3 pb-5 font-merry text-3xl leading-tight font-light text-balance sm:translate-x-0 xl:text-[3rem]">
          Silver<span className="text-primary">Hand</span> Style
        </h2>
        <div className="grid grid-cols-3 gap-2 md:gap-3 lg:gap-6 lg:pt-6">
          {STYLE_TILES.map((tile) => (
            <div key={tile.word} className="relative aspect-square overflow-clip">
              <a href={`#${CATALOG_SECTION_ID}`}>
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  width={tile.size}
                  height={tile.size}
                  className="aspect-square h-full w-full object-cover brightness-75"
                />
                <div className={TILE_LABEL_CLASSES}>
                  <span className="text-3xl text-primary xs:text-5xl sm:text-7xl">S</span>
                  {tile.word}
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>
      <ShopContainer
        renderAction={(instrument) => <AddToCartButton instrumentId={instrument.id} />}
      />
    </div>
  </main>
);
