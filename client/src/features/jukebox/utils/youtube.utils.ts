import { YOUTUBE_EMBED_URL, YOUTUBE_THUMBNAIL_URL } from '../constants/jukebox.constants';

/** Player address that starts the video at once (only rendered after a click). */
export const embedUrl = (videoId: string): string =>
  `${YOUTUBE_EMBED_URL}/${videoId}?autoplay=1&rel=0&modestbranding=1`;

/** Static cover of a video: an image, with no script or cookie from YouTube. */
export const thumbnailUrl = (videoId: string): string =>
  `${YOUTUBE_THUMBNAIL_URL}/${videoId}/hqdefault.jpg`;
