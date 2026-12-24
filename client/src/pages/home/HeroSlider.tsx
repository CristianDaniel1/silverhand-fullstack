import johnnyImage from '@/assets/johnny.webp';
import johnnyMobileImage from '@/assets/johnny-mobile.webp';
import { catalogPath } from '@/features/catalog';
import { CaretLeftIcon } from '@/shared/components/icons/CaretLeftIcon';
import { CaretRightIcon } from '@/shared/components/icons/CaretRightIcon';
import { PauseIcon } from '@/shared/components/icons/PauseIcon';
import { PlayIcon } from '@/shared/components/icons/PlayIcon';
import { ButtonLink } from '@/shared/components/ui/ButtonLink';
import { ROUTES } from '@/shared/constants/routes.constants';
import { cn } from '@/shared/lib/cn';
import { HERO_SLIDES } from './data/hero-slides.data';
import { useCarousel } from './hooks/useCarousel';
import { SLIDE_BUTTON_CLASSES } from './styles/home-page.styles';

/**
 * Home hero: Johnny's slide, then the stage photos. Changes every few seconds (with a
 * pause button), with the arrows, or by dragging.
 */
export const HeroSlider = () => {
  // Johnny's slide comes first, then the photos.
  const slideCount = HERO_SLIDES.length + 1;
  const {
    slideIndex,
    dragOffset,
    isDragging,
    isPausedByUser,
    toggleAutoplay,
    showPreviousSlide,
    showNextSlide,
    interactionHandlers,
  } = useCarousel(slideCount);
  const slideOffset = { translate: `calc(${-100 * slideIndex}% + ${dragOffset}px)` };
  // While dragging, the slides follow the pointer without easing.
  const slideMotionClasses = isDragging
    ? 'transition-none'
    : 'transition-[translate] duration-500 ease-snappy';

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Destaques"
      className="relative isolate flex h-[70vh] min-h-120 w-full cursor-grab touch-pan-y overflow-hidden bg-ink select-none active:cursor-grabbing sm:h-[80vh]"
      {...interactionHandlers}
    >
      <picture className="contents">
        <source media="(min-width: 640px)" srcSet={johnnyImage} />
        <img
          src={johnnyMobileImage}
          alt=""
          fetchPriority="high"
          draggable={false}
          className={cn(
            '-z-10 size-full shrink-0 brightness-animation object-cover',
            slideMotionClasses,
          )}
          style={slideOffset}
        />
      </picture>
      {HERO_SLIDES.map((slide) => (
        <img
          key={slide.id}
          src={slide.image}
          alt=""
          loading="lazy"
          draggable={false}
          className={cn('-z-10 size-full shrink-0 object-cover', slideMotionClasses)}
          style={slideOffset}
        />
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/20 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl flex-col items-end gap-6 px-4 pb-20 text-right sm:px-6 sm:pb-16 lg:px-8">
        <div className="animate-rise">
          <p className="font-display text-2xl font-medium text-bone txt-shadow sm:text-4xl">
            Hand's On
          </p>
          <h1 className="font-display text-display-xl font-normal text-paper txt-shadow">
            Silver<span className="text-ember">Hand</span>
          </h1>
        </div>
        <div className="flex flex-wrap justify-end gap-3">
          <ButtonLink to={catalogPath({ category: 'guitarra' })} surface="dark" size="lg">
            Ver guitarras
          </ButtonLink>
          <ButtonLink to={ROUTES.catalog} variant="secondary" surface="dark" size="lg">
            Catálogo completo
          </ButtonLink>
        </div>
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-1 sm:left-6 lg:left-8">
        <button
          type="button"
          className={SLIDE_BUTTON_CLASSES}
          aria-label="Foto anterior"
          onClick={showPreviousSlide}
        >
          <CaretLeftIcon />
        </button>
        <p className="min-w-12 text-center text-sm font-semibold text-bone tabular-nums">
          <span className="sr-only">Foto </span>
          {slideIndex + 1}
          <span aria-hidden="true">/</span>
          <span className="sr-only"> de </span>
          {slideCount}
        </p>
        <button
          type="button"
          className={SLIDE_BUTTON_CLASSES}
          aria-label="Próxima foto"
          onClick={showNextSlide}
        >
          <CaretRightIcon />
        </button>
        <button
          type="button"
          className={cn(SLIDE_BUTTON_CLASSES, 'ml-2')}
          aria-label={isPausedByUser ? 'Retomar a troca automática' : 'Pausar a troca automática'}
          onClick={toggleAutoplay}
        >
          {isPausedByUser ? <PlayIcon className="size-5" /> : <PauseIcon className="size-5" />}
        </button>
      </div>
    </section>
  );
};
