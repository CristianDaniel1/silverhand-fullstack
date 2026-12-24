import { useEffect, useRef, type KeyboardEvent } from 'react';
import { CloseIcon } from '@/shared/components/icons/CloseIcon';
import { SkipBackIcon } from '@/shared/components/icons/SkipBackIcon';
import { SkipForwardIcon } from '@/shared/components/icons/SkipForwardIcon';
import { StopIcon } from '@/shared/components/icons/StopIcon';
import { PlayIcon } from '@/shared/components/icons/PlayIcon';
import { cn } from '@/shared/lib/cn';
import { JUKEBOX_PANEL_ID } from '../constants/jukebox.constants';
import { PLAYLIST } from '../data/playlist.data';
import { useJukeboxStore } from '../store/jukebox.store';
import { JukeboxPlayer } from './JukeboxPlayer';

const CONTROL_CLASSES =
  'flex size-10 items-center justify-center rounded-control text-chrome transition-colors hover:text-bone focus-visible:outline-2 focus-visible:outline-ember';

/**
 * Floating jukebox panel. It is not a modal: the store stays usable while the music plays.
 * Closed while playing, the player stays mounted (hidden) and a small bar keeps the controls.
 */
export const JukeboxDock = () => {
  const { isOpen, isPlaying, trackIndex, open, close, play, stop, next, previous } =
    useJukeboxStore();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const stopButtonRef = useRef<HTMLButtonElement>(null);
  const track = PLAYLIST[trackIndex] ?? PLAYLIST[0];

  // Focus goes into the panel when it opens and back to what opened it when it closes.
  useEffect(() => {
    if (isOpen) {
      const { activeElement } = document;
      returnFocusRef.current = activeElement instanceof HTMLElement ? activeElement : null;
      headingRef.current?.focus();
      return;
    }
    returnFocusRef.current?.focus();
    returnFocusRef.current = null;
  }, [isOpen]);

  // Play buttons disappear once the music starts; keep the focus in the panel, on "Parar".
  useEffect(() => {
    const isFocusLost = document.activeElement === document.body;
    if (isPlaying && isFocusLost) stopButtonRef.current?.focus();
  }, [isPlaying]);

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') close();
  };

  if (!track) return null;

  const trackLabel = `${track.title}, ${track.artist}`;

  return (
    <>
      <section
        id={JUKEBOX_PANEL_ID}
        aria-labelledby="jukebox-title"
        hidden={!isOpen}
        onKeyDown={handleKeyDown}
        className="fixed inset-x-4 bottom-4 z-40 flex max-h-[calc(100dvh-6.5rem)] flex-col gap-4 overflow-y-auto border border-stage-raised bg-ink p-4 text-bone shadow-2xl sm:right-4 sm:left-auto sm:w-96 lg:max-h-[calc(100dvh-8rem)]"
      >
        <header className="flex items-center justify-between gap-4">
          <h2
            id="jukebox-title"
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-xl focus-visible:outline-none"
          >
            Jukebox <span className="text-ember">SilverHand</span>
          </h2>
          <button type="button" onClick={close} className={CONTROL_CLASSES}>
            <CloseIcon className="size-5" />
            <span className="sr-only">Fechar a jukebox</span>
          </button>
        </header>

        <JukeboxPlayer track={track} isPlaying={isPlaying} onPlay={() => play()} />

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-semibold">{track.title}</p>
            <p className="truncate text-sm text-chrome">
              {track.artist} · {track.year}
            </p>
          </div>
          <div className="flex shrink-0 items-center">
            <button type="button" onClick={previous} className={CONTROL_CLASSES}>
              <SkipBackIcon className="size-5" />
              <span className="sr-only">Faixa anterior</span>
            </button>
            {isPlaying ? (
              <button ref={stopButtonRef} type="button" onClick={stop} className={CONTROL_CLASSES}>
                <StopIcon className="size-5" />
                <span className="sr-only">Parar</span>
              </button>
            ) : (
              <button type="button" onClick={() => play()} className={CONTROL_CLASSES}>
                <PlayIcon className="size-5" />
                <span className="sr-only">Tocar</span>
              </button>
            )}
            <button type="button" onClick={next} className={CONTROL_CLASSES}>
              <SkipForwardIcon className="size-5" />
              <span className="sr-only">Próxima faixa</span>
            </button>
          </div>
        </div>

        <ol aria-label="Playlist" className="flex flex-col border-t border-stage-raised pt-2">
          {PLAYLIST.map((playlistTrack, index) => {
            const isCurrent = index === trackIndex;

            return (
              <li key={playlistTrack.videoId}>
                <button
                  type="button"
                  onClick={() => play(index)}
                  aria-current={isCurrent || undefined}
                  className={cn(
                    'flex w-full items-baseline justify-between gap-3 rounded-control px-2 py-1.5 text-left text-sm transition-colors hover:bg-stage focus-visible:outline-2 focus-visible:outline-ember',
                    isCurrent ? 'text-ember' : 'text-bone',
                  )}
                >
                  <span className="truncate">
                    {playlistTrack.title}
                    <span className="text-chrome"> · {playlistTrack.artist}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-chrome">
                    {playlistTrack.year}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="text-xs text-chrome">
          Vídeos oficiais tocados pelo YouTube ({track.channel}). Nada toca sem você mandar.
        </p>
      </section>

      {isPlaying && !isOpen && (
        <div className="fixed right-4 bottom-4 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-1 border border-stage-raised bg-ink py-1 pr-1 pl-3 text-bone shadow-2xl">
          <button
            type="button"
            onClick={open}
            aria-controls={JUKEBOX_PANEL_ID}
            aria-expanded={false}
            className="min-w-0 truncate py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-ember"
          >
            <span className="text-chrome">Tocando: </span>
            {trackLabel}
          </button>
          <button type="button" onClick={stop} className={CONTROL_CLASSES}>
            <StopIcon className="size-5" />
            <span className="sr-only">Parar a música</span>
          </button>
        </div>
      )}

      <p aria-live="polite" className="sr-only">
        {isPlaying ? `Tocando agora: ${trackLabel}` : ''}
      </p>
    </>
  );
};
