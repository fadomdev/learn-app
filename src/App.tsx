import { useCallback, useEffect, useMemo, useState } from 'react';
import { QuizMode } from './components/QuizMode';
import { VOCABULARY_DECK } from './data/vocabulary';
import {
  calculateMasteryPercentage,
  filterCardsByLevel,
  formatDeckSummary,
  getNextCardIndex,
  getPrevCardIndex,
  type LevelFilter,
} from './utils/deck';
import {
  isSpeechSupported,
  speakEnglish,
  type Accent,
} from './utils/speech';
import {
  clearLearnedProgress,
  loadAccent,
  loadLearnedIds,
  saveAccent,
  saveLearnedIds,
} from './utils/storage';

const LEVELS: LevelFilter[] = ['ALL', 'A2', 'B1', 'B2'];
type StudyMode = 'flashcards' | 'quiz';

export function App() {
  const [studyMode, setStudyMode] = useState<StudyMode>('flashcards');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('ALL');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [accent, setAccent] = useState<Accent>(() => loadAccent());
  const [learnedIds, setLearnedIds] = useState<Set<string>>(() =>
    loadLearnedIds()
  );

  useEffect(() => {
    saveLearnedIds(learnedIds);
  }, [learnedIds]);

  useEffect(() => {
    saveAccent(accent);
  }, [accent]);

  const activeCards = useMemo(
    () => filterCardsByLevel(VOCABULARY_DECK, levelFilter),
    [levelFilter]
  );

  const currentCard = activeCards[currentIndex] ?? activeCards[0];
  const mastery = calculateMasteryPercentage(learnedIds, activeCards);
  const isLearned = currentCard ? learnedIds.has(currentCard.id) : false;
  const speechAvailable = isSpeechSupported();

  const handleSelectLevel = (level: LevelFilter) => {
    setLevelFilter(level);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => getNextCardIndex(prev, activeCards.length));
    setIsFlipped(false);
  }, [activeCards.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => getPrevCardIndex(prev, activeCards.length));
    setIsFlipped(false);
  }, [activeCards.length]);

  const handleToggleLearned = () => {
    if (!currentCard) return;
    setLearnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(currentCard.id)) {
        next.delete(currentCard.id);
      } else {
        next.add(currentCard.id);
      }
      return next;
    });
  };

  const handleResetProgress = () => {
    clearLearnedProgress();
    setLearnedIds(new Set());
  };

  useEffect(() => {
    if (studyMode !== 'flashcards') return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLButtonElement) return;
      if (event.code === 'Space') {
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (event.code === 'ArrowRight') {
        handleNext();
      } else if (event.code === 'ArrowLeft') {
        handlePrev();
      } else if (event.key.toLowerCase() === 'l' && currentCard) {
        speakEnglish(currentCard.word, accent);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [accent, currentCard, handleNext, handlePrev, studyMode]);

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="badge">
          LearnApp · {formatDeckSummary(VOCABULARY_DECK)}
        </div>
        <h1>Domina inglés práctico, una tarjeta a la vez</h1>
        <p className="subtitle">
          Voltea las tarjetas, escucha pronunciación real y marca tu dominio por
          nivel CEFR.
        </p>
      </header>

      <section className="mode-bar" aria-label="Modo de estudio">
        <div className="filter-group" role="tablist" aria-label="Elegir modo">
          <button
            type="button"
            role="tab"
            aria-selected={studyMode === 'flashcards'}
            className={`pill ${studyMode === 'flashcards' ? 'pill-active' : ''}`}
            onClick={() => setStudyMode('flashcards')}
          >
            Flashcards
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={studyMode === 'quiz'}
            className={`pill ${studyMode === 'quiz' ? 'pill-active' : ''}`}
            onClick={() => setStudyMode('quiz')}
          >
            Modo Quiz
          </button>
        </div>
      </section>

      <section className="toolbar" aria-label="Filtros y acento">
        <div className="filter-group" role="tablist" aria-label="Nivel CEFR">
          {LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              role="tab"
              aria-selected={levelFilter === level}
              className={`pill ${levelFilter === level ? 'pill-active' : ''}`}
              onClick={() => handleSelectLevel(level)}
            >
              {level === 'ALL' ? 'Todos' : level}
            </button>
          ))}
        </div>

        <div className="accent-toggle" aria-label="Acento de pronunciación">
          <button
            type="button"
            className={`pill ${accent === 'en-US' ? 'pill-active' : ''}`}
            onClick={() => setAccent('en-US')}
          >
            US
          </button>
          <button
            type="button"
            className={`pill ${accent === 'en-GB' ? 'pill-active' : ''}`}
            onClick={() => setAccent('en-GB')}
          >
            UK
          </button>
        </div>
      </section>

      {studyMode === 'quiz' ? (
        <QuizMode
          key={levelFilter}
          activeCards={activeCards}
          allCards={VOCABULARY_DECK}
          accent={accent}
        />
      ) : (
        <>
          <section className="progress-panel" aria-label="Progreso del mazo">
            <div className="progress-header">
              <span>
                Tarjeta {currentIndex + 1} de {activeCards.length}
              </span>
              <div className="progress-actions">
                <span>Dominio del mazo: {mastery}%</span>
                {learnedIds.size > 0 && (
                  <button
                    type="button"
                    className="btn-reset"
                    onClick={handleResetProgress}
                  >
                    Reiniciar progreso
                  </button>
                )}
              </div>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${mastery}%` }} />
            </div>
          </section>

          {currentCard && (
            <main className="stage">
              <article
                className={`flashcard ${isFlipped ? 'flashcard-flipped' : ''}`}
                onClick={() => setIsFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                aria-label="Voltear tarjeta"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsFlipped((prev) => !prev);
                }}
              >
                <div className="card-meta">
                  <span className="tag tag-level">{currentCard.level}</span>
                  <span className="tag tag-category">
                    {currentCard.category}
                  </span>
                  {isLearned && (
                    <span className="tag tag-learned">Dominada</span>
                  )}
                </div>

                {!isFlipped ? (
                  <div className="card-body">
                    <p className="card-hint">
                      Inglés · Haz clic para ver traducción
                    </p>
                    <h2 className="card-word">{currentCard.word}</h2>
                    <p className="card-phonetic">{currentCard.phonetic}</p>

                    {speechAvailable && (
                      <button
                        type="button"
                        className="btn-audio"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentCard.word, accent);
                        }}
                      >
                        Escuchar palabra ({accent === 'en-US' ? 'US' : 'UK'})
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="card-body">
                    <p className="card-hint">Significado y contexto</p>
                    <h2 className="card-translation">
                      {currentCard.translation}
                    </h2>
                    <blockquote className="card-example">
                      “{currentCard.example}”
                    </blockquote>
                    <p className="card-example-es">
                      {currentCard.exampleTranslation}
                    </p>

                    {speechAvailable && (
                      <button
                        type="button"
                        className="btn-audio"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakEnglish(currentCard.example, accent);
                        }}
                      >
                        Escuchar oración
                      </button>
                    )}
                  </div>
                )}
              </article>

              <div className="controls">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handlePrev}
                >
                  ← Anterior
                </button>
                <button
                  type="button"
                  className={`btn ${isLearned ? 'btn-learned' : 'btn-primary'}`}
                  onClick={handleToggleLearned}
                >
                  {isLearned
                    ? '✓ Marcada como dominada'
                    : 'Marcar como dominada'}
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleNext}
                >
                  Siguiente →
                </button>
              </div>

              <p className="shortcuts">
                Atajos: <kbd>Espacio</kbd> voltear · <kbd>←</kbd>/<kbd>→</kbd>{' '}
                navegar · <kbd>L</kbd> escuchar
              </p>
            </main>
          )}
        </>
      )}

      <footer className="app-footer">
        Consejo de estudio: repite cada oración en voz alta después de escuchar el audio.
      </footer>
    </div>
  );
}

export default App;
