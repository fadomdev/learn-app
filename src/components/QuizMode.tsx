import { useMemo, useState } from 'react';
import type { Flashcard } from '../data/vocabulary';
import { buildQuizQuestions, calculateQuizAccuracy } from '../utils/quiz';
import {
  isSpeechSupported,
  speakEnglish,
  type Accent,
} from '../utils/speech';

interface QuizModeProps {
  activeCards: Flashcard[];
  allCards: Flashcard[];
  accent: Accent;
}

export function QuizMode({ activeCards, allCards, accent }: QuizModeProps) {
  const [attempt, setAttempt] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(
    () => buildQuizQuestions(activeCards, allCards),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeCards, allCards, attempt]
  );

  const currentQuestion = questions[questionIndex];
  const speechAvailable = isSpeechSupported();

  const handleRestart = () => {
    setAttempt((prev) => prev + 1);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (option: string) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  if (finished) {
    const accuracy = calculateQuizAccuracy(score, questions.length);
    return (
      <section className="quiz-summary" aria-label="Resumen del quiz">
        <p className="card-hint">Quiz completado</p>
        <h2 className="summary-score">
          {score} / {questions.length} ({accuracy}%)
        </h2>
        <p className="subtitle">
          {accuracy >= 80
            ? '¡Excelente dominio de este vocabulario!'
            : 'Buen intento: repasa las flashcards y vuelve a intentarlo.'}
        </p>
        <button type="button" className="btn btn-primary" onClick={handleRestart}>
          Repetir Quiz
        </button>
      </section>
    );
  }

  if (!currentQuestion) return null;

  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  return (
    <section className="quiz-stage" aria-label="Modo Quiz interactivo">
      <div className="progress-header">
        <span>
          Pregunta {questionIndex + 1} de {questions.length}
        </span>
        <span>Puntaje: {score}</span>
      </div>

      <article className="quiz-card">
        <div className="card-meta">
          <span className="tag tag-level">{currentQuestion.card.level}</span>
          <span className="tag tag-category">
            {currentQuestion.card.category}
          </span>
        </div>

        <div className="quiz-prompt">
          <p className="card-hint">¿Cuál es el significado correcto?</p>
          <h2 className="card-word">{currentQuestion.card.word}</h2>
          <p className="card-phonetic">{currentQuestion.card.phonetic}</p>
          {speechAvailable && (
            <button
              type="button"
              className="btn-audio"
              onClick={() => speakEnglish(currentQuestion.card.word, accent)}
            >
              Escuchar palabra ({accent === 'en-US' ? 'US' : 'UK'})
            </button>
          )}
        </div>

        <div className="quiz-options">
          {currentQuestion.options.map((option) => {
            let stateClass = '';
            if (isAnswered) {
              if (option === currentQuestion.correctAnswer) {
                stateClass = 'quiz-option-correct';
              } else if (option === selectedOption) {
                stateClass = 'quiz-option-wrong';
              }
            }
            return (
              <button
                key={option}
                type="button"
                disabled={isAnswered}
                className={`quiz-option ${stateClass}`}
                onClick={() => handleSelectOption(option)}
              >
                {option}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="quiz-feedback">
            <p className={isCorrect ? 'feedback-ok' : 'feedback-err'}>
              {isCorrect
                ? '✓ ¡Correcto!'
                : `✗ Respuesta correcta: ${currentQuestion.correctAnswer}`}
            </p>
            <p className="card-example-es">
              Ejemplo: “{currentQuestion.card.example}”
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNextQuestion}
            >
              {questionIndex + 1 >= questions.length
                ? 'Ver resultado final'
                : 'Siguiente pregunta →'}
            </button>
          </div>
        )}
      </article>
    </section>
  );
}
