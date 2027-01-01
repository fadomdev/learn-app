import { describe, expect, it } from 'vitest';
import { VOCABULARY_DECK } from '../data/vocabulary';
import {
  calculateMasteryPercentage,
  filterCardsByLevel,
  formatDeckSummary,
  getNextCardIndex,
  getPrevCardIndex,
} from './deck';

describe('deck utilities', () => {
  it('returns all cards when filter is ALL', () => {
    expect(filterCardsByLevel(VOCABULARY_DECK, 'ALL')).toHaveLength(
      VOCABULARY_DECK.length
    );
  });

  it('filters cards accurately by CEFR level', () => {
    const b1Cards = filterCardsByLevel(VOCABULARY_DECK, 'B1');
    expect(b1Cards.length).toBeGreaterThan(0);
    expect(b1Cards.every((card) => card.level === 'B1')).toBe(true);
  });

  it('wraps around cleanly when navigating forward and backward', () => {
    expect(getNextCardIndex(2, 3)).toBe(0);
    expect(getPrevCardIndex(0, 3)).toBe(2);
    expect(getNextCardIndex(0, 0)).toBe(0);
    expect(getPrevCardIndex(0, 0)).toBe(0);
  });

  it('calculates mastery percentage only for cards in the active deck', () => {
    const a2Cards = filterCardsByLevel(VOCABULARY_DECK, 'A2');
    const learned = new Set<string>([a2Cards[0].id, 'non-existent-id']);
    const expected = Math.round((1 / a2Cards.length) * 100);

    expect(calculateMasteryPercentage(learned, a2Cards)).toBe(expected);
    expect(calculateMasteryPercentage(learned, [])).toBe(0);
  });

  it('formats deck summary with card and unique category counts', () => {
    const summary = formatDeckSummary(VOCABULARY_DECK);
    expect(summary).toContain(`${VOCABULARY_DECK.length} tarjetas`);
    expect(summary).toContain('categorías');
  });
});
