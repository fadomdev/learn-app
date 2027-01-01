import type { CefrLevel, Flashcard } from '../data/vocabulary';

export type LevelFilter = 'ALL' | CefrLevel;

export function filterCardsByLevel(
  cards: Flashcard[],
  level: LevelFilter
): Flashcard[] {
  if (level === 'ALL') {
    return cards;
  }
  return cards.filter((card) => card.level === level);
}

export function getNextCardIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function getPrevCardIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (currentIndex - 1 + total) % total;
}

export function calculateMasteryPercentage(
  learnedIds: ReadonlySet<string>,
  cards: Flashcard[]
): number {
  if (cards.length === 0) return 0;
  const learnedInDeck = cards.filter((card) => learnedIds.has(card.id)).length;
  return Math.round((learnedInDeck / cards.length) * 100);
}

export function formatDeckSummary(cards: Flashcard[]): string {
  const categories = new Set(cards.map((card) => card.category)).size;
  return `${cards.length} tarjetas · ${categories} categorías`;
}
