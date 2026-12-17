import type { InstrumentImage } from '@/shared/interfaces/instrument.interface';
import type { GalleryView } from '../interfaces/gallery-view.interface';
import { CLOSE_UP_FRAMES } from '../data/gallery-close-ups.data';

/**
 * Views of the gallery: every real photo, or, with a single photo, close-ups framed from it
 * so the page still offers more than one angle. No photo at all means no views.
 *
 * @param name - Instrument name, for the alternative texts.
 * @param images - Gallery photos from the API.
 * @param coverImage - Cover used when the gallery is empty.
 */
export const galleryViews = (
  name: string,
  images: InstrumentImage[],
  coverImage: string | null,
): GalleryView[] => {
  if (images.length > 1) {
    return images.map((image, index) => ({
      id: String(image.id),
      url: image.url,
      alt: image.alt ?? `${name}, foto ${index + 1}`,
      mainClassName: '',
      thumbnailClassName: '',
    }));
  }

  const photoUrl = images[0]?.url ?? coverImage;
  if (!photoUrl) return [];

  return CLOSE_UP_FRAMES.map((frame) => ({
    id: frame.label,
    url: photoUrl,
    alt: `${name}, ${frame.label}`,
    mainClassName: frame.mainClassName,
    thumbnailClassName: frame.thumbnailClassName,
  }));
};
