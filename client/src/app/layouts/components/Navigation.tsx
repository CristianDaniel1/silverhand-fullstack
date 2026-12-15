import { Link } from 'react-router';
import { CATALOG_SECTION_ID, categoryCatalogPath } from '@/features/catalog';
import { cn } from '@/shared/lib/cn';
import { CATEGORY_LINKS } from '../data/navigation.data';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Category links of the home page (side menu on small screens). */
export const Navigation = ({ isOpen, onClose }: NavigationProps) => {
  // Same-page links do not scroll by themselves: bring the catalog into view.
  const handleNavigate = () => {
    onClose();
    document.getElementById(CATALOG_SECTION_ID)?.scrollIntoView();
  };

  return (
    <nav
      aria-label="Categorias"
      className="z-50 flex justify-self-center text-sm tracking-wider text-inherit lg:z-30"
    >
      {isOpen && (
        <div
          aria-hidden="true"
          className="open-backdrop absolute top-0 left-0 z-30 min-h-screen w-full bg-black/60 pb-4 lg:hidden"
          onClick={onClose}
        ></div>
      )}
      <ul
        className={cn(
          'absolute top-0 right-0 z-40 flex h-screen w-60 flex-col items-center gap-6 bg-[#131313] px-4 pt-40 pb-10 transition-all duration-500 sm:w-80 lg:static lg:h-auto lg:w-screen lg:translate-x-0 lg:flex-row lg:justify-center lg:gap-8 lg:py-4 lg:transition-none',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {CATEGORY_LINKS.map((categoryLink) => (
          <li key={categoryLink.category}>
            <Link
              to={categoryCatalogPath(categoryLink.category)}
              preventScrollReset
              onClick={handleNavigate}
              className="duration-200 hover:text-primary"
            >
              {categoryLink.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
