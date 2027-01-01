import { describe, expect, it } from 'vitest';
import {
  ACCENT_STORAGE_KEY,
  LEARNED_STORAGE_KEY,
  clearLearnedProgress,
  loadAccent,
  loadLearnedIds,
  saveAccent,
  saveLearnedIds,
  type StorageLike,
} from './storage';

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };
}

describe('storage utilities', () => {
  it('saves and loads learned card IDs', () => {
    const storage = createMemoryStorage();
    saveLearnedIds(new Set(['a2-commute', 'b1-catch-up']), storage);

    const loaded = loadLearnedIds(storage);
    expect([...loaded]).toEqual(['a2-commute', 'b1-catch-up']);
  });

  it('recovers safely from corrupted JSON in storage', () => {
    const storage = createMemoryStorage();
    storage.setItem(LEARNED_STORAGE_KEY, '{not-valid-json');

    expect(loadLearnedIds(storage).size).toBe(0);
  });

  it('clears learned progress without erasing accent preference', () => {
    const storage = createMemoryStorage();
    saveLearnedIds(new Set(['a2-commute']), storage);
    saveAccent('en-GB', storage);

    clearLearnedProgress(storage);

    expect(loadLearnedIds(storage).size).toBe(0);
    expect(loadAccent(storage)).toBe('en-GB');
  });

  it('falls back to en-US for unknown accent values', () => {
    const storage = createMemoryStorage();
    storage.setItem(ACCENT_STORAGE_KEY, 'fr-FR');

    expect(loadAccent(storage)).toBe('en-US');
  });
});
