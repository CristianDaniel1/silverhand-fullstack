import { MusicNotesIcon } from '@/shared/components/icons/MusicNotesIcon';
import { cn } from '@/shared/lib/cn';
import { JUKEBOX_PANEL_ID } from '../constants/jukebox.constants';
import { useJukeboxStore } from '../store/jukebox.store';

interface JukeboxButtonProps {
  className?: string;
}

/** Header button that opens and closes the jukebox; it pulses while music plays. */
export const JukeboxButton = ({ className }: JukeboxButtonProps) => {
  const isOpen = useJukeboxStore((state) => state.isOpen);
  const isPlaying = useJukeboxStore((state) => state.isPlaying);
  const toggle = useJukeboxStore((state) => state.toggle);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-controls={JUKEBOX_PANEL_ID}
      aria-expanded={isOpen}
      aria-label={isOpen ? 'Fechar a jukebox' : 'Abrir a jukebox'}
      className={cn(
        'flex size-10 items-center justify-center rounded-control text-bone transition-colors hover:text-ember focus-visible:outline-2 focus-visible:outline-ember',
        isPlaying && 'text-ember motion-safe:animate-pulse',
        className,
      )}
    >
      <MusicNotesIcon />
    </button>
  );
};
