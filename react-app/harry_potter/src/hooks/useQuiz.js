import { useState } from 'react';
import { questions, PASS_THRESHOLD } from '../data/questions';

export function useQuiz() {
  const [screen, setScreen] = useState('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [lastCorrect, setLastCorrect] = useState(false);

  const question = questions[currentQ];
  const total = questions.length;
  const passed = score >= PASS_THRESHOLD;
  const feedbackText = showFeedback
    ? (lastCorrect ? question.feedback.correct : question.feedback.wrong)
    : null;

  const handleSubmit = () => {
    if (!selected) return;
    const option = question.options.find(o => o.id === selected);
    const correct = !!option.correct;
    setLastCorrect(correct);
    if (correct) setScore(s => s + 1);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
      setShowFeedback(false);
    } else {
      setScreen('result');
    }
  };

  const handleRetry = () => {
    setScreen('intro');
    setCurrentQ(0);
    setSelected(null);
    setShowFeedback(false);
    setScore(0);
    setLastCorrect(false);
  };

  return {
    screen,
    setScreen,
    currentQ,
    total,
    question,
    selected,
    setSelected,
    showFeedback,
    score,
    lastCorrect,
    passed,
    feedbackText,
    handleSubmit,
    handleNext,
    handleRetry,
  };
}
