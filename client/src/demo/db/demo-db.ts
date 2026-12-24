import { DEMO_STORAGE_FULL_EVENT, DEMO_STORAGE_KEY } from '@/shared/constants/demo.constants';
import { reportError } from '@/shared/lib/report-error';
import type { DemoDb } from '../interfaces/demo-db.interface';
import { createInitialDb, DEMO_DB_VERSION } from './initial-db';

let currentDb: DemoDb | undefined;

const isCurrentVersion = (value: unknown): value is DemoDb =>
  typeof value === 'object' &&
  value !== null &&
  'version' in value &&
  value.version === DEMO_DB_VERSION;

/** Saved demo of this browser, or a fresh one (also when storage is blocked or corrupt). */
const loadDb = (): DemoDb => {
  try {
    const saved = localStorage.getItem(DEMO_STORAGE_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : undefined;
    if (isCurrentVersion(parsed)) return parsed;
  } catch (error) {
    reportError('demo: read the saved data', error);
  }
  return createInitialDb();
};

/** The demo's data; handlers change it and call saveDb(). */
export const getDb = (): DemoDb => {
  currentDb ??= loadDb();
  return currentDb;
};

let isStorageFull = false;

/** Tells the banner when saving starts or stops failing, so the user knows a reload loses data. */
const setStorageFull = (isFull: boolean) => {
  if (isFull === isStorageFull) return;
  isStorageFull = isFull;
  window.dispatchEvent(new CustomEvent(DEMO_STORAGE_FULL_EVENT, { detail: isFull }));
};

/**
 * Persists the demo. Without storage (private mode, full quota) the data lives in memory until
 * a reload, and the demo banner says so.
 */
export const saveDb = () => {
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(getDb()));
    setStorageFull(false);
  } catch {
    setStorageFull(true);
  }
};

/** Back to the starting point (tests and "Resetar demo"). */
export const resetDb = () => {
  currentDb = createInitialDb();
  saveDb();
};

/** Next numeric id for instruments, images, carts and their items. */
export const nextId = () => {
  const db = getDb();
  db.lastId += 1;
  return db.lastId;
};
