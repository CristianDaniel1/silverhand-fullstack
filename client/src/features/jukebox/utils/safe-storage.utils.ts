import type { StateStorage } from 'zustand/middleware';
import { reportError } from '@/shared/lib/report-error';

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
    } catch (error) {
      reportError('jukebox: remember the track', error);
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name);
    } catch (error) {
      reportError('jukebox: forget the track', error);
    }
  },
};
