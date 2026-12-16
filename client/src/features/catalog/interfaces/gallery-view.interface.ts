/** One view of the gallery: a photo, or a framed close-up of the same photo. */
export interface GalleryView {
  id: string;
  url: string;
  alt: string;
  /** Transform that frames the close-up in the main area (empty for the whole photo). */
  mainClassName: string;
  /** Same framing, stronger, for the small thumbnail. */
  thumbnailClassName: string;
}

/** Framing of a close-up made from the cover photo. */
export interface CloseUpFrame {
  label: string;
  mainClassName: string;
  thumbnailClassName: string;
}
