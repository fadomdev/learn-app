import type { Accent } from './speech';

export const LEARNED_STORAGE_KEY = 'learn-app:learned-ids';
export const ACCENT_STORAGE_KEY = 'learn-app:accent';

export type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

function getBrowserStorage(): StorageLike | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadLearnedIds(
  storage: StorageLike | null = getBrowserStorage()
): Set<string> {
  if (!storage) return new Set();
  try {
    const raw = storage.getItem(LEARNED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((item): item is string => typeof item === 'string'));
  } catch {
    return new Set();
  }
}

export function saveLearnedIds(
  ids: ReadonlySet<string>,
  storage: StorageLike | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(LEARNED_STORAGE_KEY, JSON.stringify([...ids]));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function loadAccent(
  storage: StorageLike | null = getBrowserStorage()
): Accent {
  if (!storage) return 'en-US';
  try {
    const value = storage.getItem(ACCENT_STORAGE_KEY);
    return value === 'en-GB' ? 'en-GB' : 'en-US';
  } catch {
    return 'en-US';
  }
}

export function saveAccent(
  accent: Accent,
  storage: StorageLike | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(ACCENT_STORAGE_KEY, accent);
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function clearLearnedProgress(
  storage: StorageLike | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.removeItem(LEARNED_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
