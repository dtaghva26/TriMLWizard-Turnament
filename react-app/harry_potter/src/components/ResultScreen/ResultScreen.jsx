import { ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import { questions, PASS_THRESHOLD } from '../../data/questions';
import './ResultScreen.css';

export default function ResultScreen({ score, passed, onQualify, handleRetry }) {
  const total = questions.length;

  return (
    <div className="result-page">
      <div className="result-container">
        <div className="result-hero">
          {passed
            ? <CheckCircle className="result-hero__icon result-hero__icon--pass" />
            : <AlertCircle className="result-hero__icon result-hero__icon--fail" />
          }
          <h1 className={`result-hero__title ${passed ? 'result-hero__title--pass' : 'result-hero__title--fail'}`}>
            {passed ? 'Qualified!' : 'Not Qualified'}
          </h1>
          <p className="result-hero__subtitle">
            {passed
              ? 'You have earned your place in the ML Championship.'
              : `You scored ${score} out of ${total}. You need at least ${PASS_THRESHOLD} to proceed.`}
          </p>
        </div>

        <div className={`score-card ${passed ? 'score-card--pass' : 'score-card--fail'}`}>
          <p className="score-card__label">Your Score</p>
          <p className={`score-card__number ${passed ? 'score-card__number--pass' : 'score-card__number--fail'}`}>
            {score} <span className="score-card__total">/ {total}</span>
          </p>
          <p className="score-card__quote">
            {passed
              ? `"Impressive," McGonagall says, stamping your entry permit. "You've demonstrated solid statistical foundations. Draco won't know what hit him."`
              : `"Not yet ready," Dumbledore says gently. "The foundations of statistics must be second nature before you can face the ML Championship. Study and return."`
            }
          </p>
        </div>

        {passed ? (
          <button className="btn-qualify" onClick={onQualify}>
            Enter the ML Championship <ChevronRight className="btn-qualify__icon" />
          </button>
        ) : (
          <button className="btn-retry" onClick={handleRetry}>
            Study &amp; Try Again
          </button>
        )}
      </div>
    </div>
  );
}
