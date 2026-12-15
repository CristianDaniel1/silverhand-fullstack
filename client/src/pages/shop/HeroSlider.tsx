import { useState } from 'react';
import johnnyImage from '@/assets/johnny.webp';
import johnnyMobileImage from '@/assets/johnny-mobile.jpg';
import { useAuth } from '@/features/auth';
import { CaretLeftIcon } from '@/shared/components/icons/CaretLeftIcon';
import { CaretRightIcon } from '@/shared/components/icons/CaretRightIcon';
import { HERO_SLIDES } from './data/hero-slides.data';

/** Home hero: the photos rotate with the arrows; signed-in users also get Johnny's slide. */
export const HeroSlider = () => {
  const { userAuth, isPending } = useAuth(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const slideOffset = { translate: `${-100 * slideIndex}%` };

  const showPreviousSlide = () => {
    setSlideIndex((index) => (index === 0 ? HERO_SLIDES.length - 1 : index - 1));
  };

  const showNextSlide = () => {
    setSlideIndex((index) => (index === HERO_SLIDES.length - 1 ? 0 : index + 1));
  };

  return (
    <div className="relative flex h-[65vh] w-full overflow-clip sm:h-[85vh]">
      {userAuth && (
        <>
          <img
            src={johnnyImage}
            alt="Johnny Silverhand"
            className="brightness-animation z-[-1] hidden aspect-video h-full w-full shrink-0 grow-0 bg-black object-cover duration-500 ease-in-out sm:inline-block"
            style={slideOffset}
          />
          <img
            src={johnnyMobileImage}
            alt="Johnny Silverhand Mobile"
            className="brightness-animation z-[-1] aspect-video h-full w-full shrink-0 grow-0 bg-black object-cover duration-500 ease-in-out sm:hidden"
            style={slideOffset}
          />
        </>
      )}
      {isPending && (
        <div className="z-[-1] aspect-video h-full w-full shrink-0 grow-0 bg-black object-cover"></div>
      )}
      {!isPending &&
        HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            className="z-[-1] aspect-video h-full w-full shrink-0 grow-0 object-cover duration-500 ease-in-out"
            style={slideOffset}
          />
        ))}
      <div className="absolute flex h-full w-full items-end justify-between pb-6 sm:items-center sm:px-5 sm:pb-0">
        <button
          type="button"
          className="rounded-md bg-transparent p-3 text-white duration-200 hover:text-primary active:text-white"
          aria-label="passar para imagem da esquerda"
          onClick={showPreviousSlide}
        >
          <CaretLeftIcon />
        </button>
        <button
          type="button"
          className="rounded-md bg-transparent p-3 text-white duration-200 hover:text-primary active:text-white"
          aria-label="passar para a próxima imagem"
          onClick={showNextSlide}
        >
          <CaretRightIcon />
        </button>
      </div>
      <div className="absolute top-0 right-0 bottom-0 left-0 z-[-1] max-container grid h-full w-full items-end padding-x font-merry">
        <div className="max-container w-full padding-y">
          <div className="txt-shadow flex animate-[opacity_0.5s_ease-in-out_backwards] justify-end pb-2 text-2xl font-medium text-slate-100 sm:text-4xl">
            Hand's On
          </div>
          <h1 className="txt-shadow flex animate-[opacity_0.5s_0.3s_ease-in-out_backwards] justify-end pb-4 text-4xl font-light text-white sm:pb-0 sm:text-6xl lg:text-8xl">
            <div>
              Silver
              <span className="text-primary">Hand</span>
            </div>
          </h1>
        </div>
      </div>
    </div>
  );
};
