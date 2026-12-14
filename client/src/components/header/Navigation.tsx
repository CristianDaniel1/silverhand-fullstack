import { useFilterStore } from '../../store/filterStore.ts';
import type { InstrumentCategory } from '../../types';

interface NavigationProps {
  isVisible: boolean;
  onCloseBar: (visible: boolean) => void;
  onToggleBar: () => void;
}

export const Navigation = ({ isVisible, onCloseBar, onToggleBar }: NavigationProps) => {
  const setCategory = useFilterStore((state) => state.setCategory);
  const clearFilters = useFilterStore((state) => state.clearFilters);

  function handleCloseBar(categ: string) {
    clearFilters();
    let categFormatted: InstrumentCategory;
    if (categ === 'violão') categFormatted = 'violao';
    else categFormatted = categ as InstrumentCategory;

    setCategory(categFormatted);
    if (isVisible) onCloseBar(false);
  }

  return (
    <nav className="z-50 flex justify-self-center text-sm tracking-wider text-inherit lg:z-30">
      {isVisible && (
        <div
          className={`${
            !isVisible ? 'hide-backdrop hidden' : 'open-backdrop lg:hidden'
          } absolute left-0 top-0 z-30 min-h-screen w-full bg-black/60 pb-4`}
          onClick={onToggleBar}
        ></div>
      )}
      <ul
        className={`absolute right-0 top-0 z-40 flex h-screen w-60 flex-col items-center gap-6 bg-[#131313] px-4 pb-10 pt-40 transition-all duration-500 sm:w-80 lg:static lg:h-auto lg:w-screen lg:translate-x-0 lg:flex-row lg:justify-center lg:gap-8 lg:py-4 lg:transition-none ${
          isVisible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <li>
          <a
            href="#shop"
            onClick={() => handleCloseBar('guitarra')}
            className="duration-200 hover:text-primary"
          >
            Guitarras
          </a>
        </li>

        <li>
          <a
            href="#shop"
            onClick={() => handleCloseBar('violão')}
            className="duration-200 hover:text-primary"
          >
            Violões
          </a>
        </li>
        <li>
          <a
            href="#shop"
            onClick={() => handleCloseBar('contrabaixo')}
            className="duration-200 hover:text-primary"
          >
            Contrabaixos
          </a>
        </li>
      </ul>
    </nav>
  );
};
