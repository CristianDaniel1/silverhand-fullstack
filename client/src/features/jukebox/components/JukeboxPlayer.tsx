import { PlayIcon } from '@/shared/components/icons/PlayIcon';
import type { Track } from '../interfaces/track.interface';
import { embedUrl, thumbnailUrl } from '../utils/youtube.utils';

interface JukeboxPlayerProps {
  track: Track;
  isPlaying: boolean;
  onPlay: () => void;
}

/**
 * The video area. Until the first play it is only a cover image (a "facade"): the YouTube
 * player, its scripts and cookies load only when the person asks for music.
 */
export const JukeboxPlayer = ({ track, isPlaying, onPlay }: JukeboxPlayerProps) => {
  if (isPlaying) {
    return (
      <iframe
        key={track.videoId}
        src={embedUrl(track.videoId)}
        title={`${track.title}, ${track.artist} (vídeo do YouTube)`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full bg-ink"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      aria-label={`Tocar ${track.title}, de ${track.artist}`}
      className="group relative block aspect-video w-full overflow-hidden bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
    >
      <img
        src={thumbnailUrl(track.videoId)}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        className="size-full object-cover opacity-70 transition-opacity group-hover:opacity-90"
      />
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-ember text-ink shadow-lg transition-transform group-hover:scale-105">
          <PlayIcon className="size-6 translate-x-0.5" />
        </span>
      </span>
    </button>
  );
};
