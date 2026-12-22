import { afterEach, describe, expect, test, vi } from 'vitest';
import { DEMO_STORAGE_FULL_EVENT, DEMO_STORAGE_KEY } from '@/shared/constants/demo.constants';
import { getDb, resetDb, saveDb } from './demo-db';

describe('demo database', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    resetDb();
  });

  test('starts with the seed catalog and the demo account signed in', () => {
    resetDb();
    const db = getDb();

    expect(db.instruments).toHaveLength(32);
    expect(db.users.find((user) => user.id === db.sessionUserId)?.role).toBe('ADMIN_ROLE');
    expect(JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) ?? '{}').version).toBe(db.version);
  });

  test('keeps working in memory when storage is full, and says so until saving works again', () => {
    const storageFullStates: unknown[] = [];
    const listener = (event: Event) => {
      if (event instanceof CustomEvent) storageFullStates.push(event.detail);
    };
    window.addEventListener(DEMO_STORAGE_FULL_EVENT, listener);
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });

    getDb().sessionUserId = null;
    expect(() => saveDb()).not.toThrow();
    saveDb();
    expect(getDb().sessionUserId).toBeNull();

    setItem.mockRestore();
    saveDb();
    window.removeEventListener(DEMO_STORAGE_FULL_EVENT, listener);
    expect(storageFullStates).toEqual([true, false]);
  });
});
