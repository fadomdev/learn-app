import type { Flashcard } from '../data/vocabulary';

export interface QuizQuestion {
  card: Flashcard;
  options: string[];
  correctAnswer: string;
}

export function shuffleItems<T>(
  items: readonly T[],
  randomFn: () => number = Math.random
): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(randomFn() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildQuizQuestions(
  activeCards: readonly Flashcard[],
  allCards: readonly Flashcard[],
  optionCount = 4,
  randomFn: () => number = Math.random
): QuizQuestion[] {
  const orderedCards = shuffleItems(activeCards, randomFn);

  return orderedCards.map((card) => {
    const distractors = shuffleItems(
      allCards
        .filter((candidate) => candidate.id !== card.id)
        .map((candidate) => candidate.translation),
      randomFn
    ).slice(0, Math.max(0, optionCount - 1));

    const options = shuffleItems([card.translation, ...distractors], randomFn);

    return {
      card,
      options,
      correctAnswer: card.translation,
    };
  });
}

export function calculateQuizAccuracy(score: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((score / total) * 100);
}
