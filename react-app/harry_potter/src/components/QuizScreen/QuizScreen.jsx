import { ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import './QuizScreen.css';

export default function QuizScreen({
  question,
  currentQ,
  total,
  score,
  selected,
  setSelected,
  showFeedback,
  lastCorrect,
  feedbackText,
  handleSubmit,
  handleNext,
}) {
  const progressPct = ((currentQ + (showFeedback ? 1 : 0)) / total) * 100;

  return (
    <div className="quiz-page">
      <div className="quiz-container">
        <div className="quiz-header">
          <div>
            <p className="quiz-label">Statistics Qualifier</p>
            <h1 className="quiz-title">Question {currentQ + 1} of {total}</h1>
          </div>
          <div className="quiz-score">
            <p className="quiz-score__label">Score</p>
            <p className="quiz-score__value">
              {showFeedback || currentQ > 0
                ? `${score} / ${currentQ + (showFeedback ? 1 : 0)}`
                : '—'}
            </p>
          </div>
        </div>

        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="question-card">
          <h2 className="question-text">{question.question}</h2>

          <div className="options-list">
            {question.options.map(option => {
              let optionClass = 'option-btn';
              if (showFeedback && option.correct) optionClass += ' option-btn--correct';
              else if (showFeedback && selected === option.id && !option.correct) optionClass += ' option-btn--wrong';
              else if (selected === option.id) optionClass += ' option-btn--selected';

              return (
                <button
                  key={option.id}
                  className={optionClass}
                  onClick={() => !showFeedback && setSelected(option.id)}
                  disabled={showFeedback}
                >
                  <div className={`radio-dot ${selected === option.id ? 'radio-dot--selected' : ''}`} />
                  <div>
                    <p className="option-label">{option.label}</p>
                    <p className="option-hint">{option.hint}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {!showFeedback && (
            <button
              className="btn-submit"
              onClick={handleSubmit}
              disabled={!selected}
            >
              Submit Answer
            </button>
          )}
        </div>

        {showFeedback && feedbackText && (
          <div className={`feedback-panel ${lastCorrect ? 'feedback-panel--correct' : 'feedback-panel--wrong'}`}>
            <div className="feedback-panel__header">
              {lastCorrect
                ? <CheckCircle className="feedback-panel__icon feedback-panel__icon--correct" />
                : <AlertCircle className="feedback-panel__icon feedback-panel__icon--wrong" />
              }
              <span className={`feedback-panel__status ${lastCorrect ? 'feedback-panel__status--correct' : 'feedback-panel__status--wrong'}`}>
                {lastCorrect ? 'Correct!' : 'Incorrect'}
              </span>
            </div>
            <p className="feedback-panel__text">{feedbackText}</p>
          </div>
        )}

        {showFeedback && (
          <button className="btn-next" onClick={handleNext}>
            {currentQ < total - 1 ? 'Next Question' : 'See My Results'}
            <ChevronRight className="btn-next__icon" />
          </button>
        )}
      </div>
    </div>
  );
}
