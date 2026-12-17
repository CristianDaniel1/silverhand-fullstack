export interface JukeboxState {
  isOpen: boolean;
  /** Only true after a click: the jukebox never plays on its own, not even after a reload. */
  isPlaying: boolean;
  trackIndex: number;
  open: () => void;
  close: () => void;
  toggle: () => void;
  /** Plays the given track, or the current one. */
  play: (trackIndex?: number) => void;
  stop: () => void;
  next: () => void;
  previous: () => void;
}
