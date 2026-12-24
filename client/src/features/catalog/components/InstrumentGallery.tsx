import { useRef, useState, type KeyboardEvent } from 'react';
import { Dialog } from '@/shared/components/ui/Dialog';
import type { InstrumentImage } from '@/shared/interfaces/instrument.interface';
import { cn } from '@/shared/lib/cn';
import { THUMBNAIL_KEY_MOVES } from '../data/gallery-key-moves.data';
import { galleryViews } from '../utils/gallery-views.utils';

interface InstrumentGalleryProps {
  name: string;
  images: InstrumentImage[];
  /** Used when the instrument has no gallery yet. */
  coverImage: string | null;
}

/** Main view, keyboard-navigable thumbnails and the whole photo zoomed in a dialog. */
export const InstrumentGallery = ({ name, images, coverImage }: InstrumentGalleryProps) => {
  const views = galleryViews(name, images, coverImage);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedView = views[selectedIndex] ?? views[0];

  const handleThumbnailKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const move = THUMBNAIL_KEY_MOVES[event.key];
    if (!move) return;

    event.preventDefault();
    const nextIndex = move(selectedIndex, views.length);
    setSelectedIndex(nextIndex);
    thumbnailRefs.current[nextIndex]?.focus();
  };

  if (!selectedView) {
    return (
      <div className="flex aspect-square w-full items-center justify-center border border-dashed border-line bg-paper-muted text-smoke">
        Foto em breve
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsZoomOpen(true)}
        aria-label="Ampliar foto"
        className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden border border-line bg-paper shadow-lg focus-visible:outline-3 focus-visible:outline-ember"
      >
        <img
          src={selectedView.url}
          alt={selectedView.alt}
          width={800}
          height={800}
          fetchPriority="high"
          className={cn(
            'size-full object-cover transition-transform duration-500 ease-snappy',
            selectedView.mainClassName,
          )}
        />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 rounded-control bg-ink/80 px-2 py-1 text-xs font-semibold text-bone opacity-0 transition-opacity group-hover:opacity-100"
        >
          Ampliar
        </span>
      </button>

      {views.length > 1 && (
        <div
          role="group"
          aria-label="Fotos do instrumento"
          className="absolute top-4 left-4 flex flex-col gap-2"
        >
          {views.map((view, index) => {
            const isSelected = index === selectedIndex;

            return (
              <button
                key={view.id}
                ref={(element) => {
                  thumbnailRefs.current[index] = element;
                }}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Ver foto ${index + 1} de ${views.length}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={handleThumbnailKeyDown}
                className={cn(
                  'size-14 overflow-hidden rounded-sm border bg-paper shadow-sm transition-colors sm:size-18',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember',
                  isSelected ? 'border-ember' : 'border-line hover:border-smoke',
                )}
              >
                <img
                  src={view.url}
                  alt=""
                  className={cn('size-full object-cover', view.thumbnailClassName)}
                />
              </button>
            );
          })}
        </div>
      )}

      <Dialog
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        title={name}
        className="w-[min(64rem,calc(100%-2rem))]"
      >
        <img
          src={selectedView.url}
          alt={`${name}, foto inteira`}
          className="mx-auto max-h-[75dvh] w-full object-contain"
        />
      </Dialog>
    </div>
  );
};
