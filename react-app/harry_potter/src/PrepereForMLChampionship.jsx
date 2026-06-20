import { useQuiz } from './hooks/useQuiz';
import IntroScreen  from './components/IntroScreen/IntroScreen';
import QuizScreen   from './components/QuizScreen/QuizScreen';
import ResultScreen from './components/ResultScreen/ResultScreen';

export default function PrepereForMLChampionship({ onQualify }) {
  const quiz = useQuiz();

  if (quiz.screen === 'intro')  return <IntroScreen onStart={() => quiz.setScreen('quiz')} />;
  if (quiz.screen === 'quiz')   return <QuizScreen  {...quiz} />;
  if (quiz.screen === 'result') return <ResultScreen {...quiz} onQualify={onQualify} />;
}
