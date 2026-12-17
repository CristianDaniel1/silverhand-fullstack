import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { JUKEBOX_STORAGE_KEY } from '../constants/jukebox.constants';
import { PLAYLIST } from '../data/playlist.data';
import type { JukeboxState } from '../interfaces/jukebox-state.interface';
import { safeLocalStorage } from '../utils/safe-storage.utils';

/** The stored track, or the first one if storage holds something unexpected. */
const readStoredIndex = (persisted: unknown): number => {
  const trackIndex =
    typeof persisted === 'object' && persisted && 'trackIndex' in persisted
      ? persisted.trackIndex
      : undefined;
  const isValid =
    typeof trackIndex === 'number' &&
    Number.isInteger(trackIndex) &&
    trackIndex >= 0 &&
    trackIndex < PLAYLIST.length;
  return isValid ? trackIndex : 0;
};

const wrapIndex = (index: number) => (index + PLAYLIST.length) % PLAYLIST.length;

/** Panel, current track and playback. Only the track survives a reload. */
export const useJukeboxStore = create<JukeboxState>()(
  persist(
    (set) => ({
      isOpen: false,
      isPlaying: false,
      trackIndex: 0,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),
      play: (trackIndex) =>
        set((state) => ({ isPlaying: true, trackIndex: trackIndex ?? state.trackIndex })),
      stop: () => set({ isPlaying: false }),
      next: () => set((state) => ({ trackIndex: wrapIndex(state.trackIndex + 1) })),
      previous: () => set((state) => ({ trackIndex: wrapIndex(state.trackIndex - 1) })),
    }),
    {
      name: JUKEBOX_STORAGE_KEY,
      storage: createJSONStorage(() => safeLocalStorage),
      partialize: (state) => ({ trackIndex: state.trackIndex }),
      // An index from an older, longer playlist falls back to the first track.
      merge: (persisted, current) => ({ ...current, trackIndex: readStoredIndex(persisted) }),
    },
  ),
);
