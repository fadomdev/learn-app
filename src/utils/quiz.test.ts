import { describe, expect, it } from 'vitest';
import { VOCABULARY_DECK } from '../data/vocabulary';
import { filterCardsByLevel } from './deck';
import { buildQuizQuestions, calculateQuizAccuracy } from './quiz';

describe('quiz utilities', () => {
  it('builds one question per active card with 4 unique options including the answer', () => {
    const a2Cards = filterCardsByLevel(VOCABULARY_DECK, 'A2');
    const questions = buildQuizQuestions(a2Cards, VOCABULARY_DECK, 4, () => 0.42);

    expect(questions).toHaveLength(a2Cards.length);
    for (const q of questions) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options).toContain(q.correctAnswer);
    }
  });

  it('calculates quiz accuracy safely including empty totals', () => {
    expect(calculateQuizAccuracy(3, 4)).toBe(75);
    expect(calculateQuizAccuracy(0, 0)).toBe(0);
    expect(calculateQuizAccuracy(9, 9)).toBe(100);
  });
});
