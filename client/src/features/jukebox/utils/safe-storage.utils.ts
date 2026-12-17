import type { StateStorage } from 'zustand/middleware';

/**
 * localStorage that never throws: with storage blocked (private mode, full quota) the jukebox
 * simply forgets the last track instead of breaking the page.
 */
export const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value);
    } catch {
      // Not remembering the track is fine.
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch {
      // Nothing to clean up.
    }
  },
};
