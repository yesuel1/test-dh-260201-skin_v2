import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import QuestionPage from './pages/QuestionPage';
import LoadingPage from './pages/LoadingPage';
import ResultPage from './pages/ResultPage';
import { PageType, Answer, SkinType } from './types';
import { questions } from './data/questions';
import { calculateResult } from './utils/diagnosis';

const STORAGE_KEY = 'skin_diagnosis_result';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [result, setResult] = useState<SkinType | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Load saved result from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const savedResult = JSON.parse(saved);
        setResult(savedResult);
      } catch (e) {
        console.error('Failed to load saved result');
      }
    }
  }, []);

  // Save result to localStorage
  useEffect(() => {
    if (result) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    }
  }, [result]);

  const handleStart = () => {
    setCurrentPage('question');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setResult(null);
  };

  const handleSelectOption = (optionId: string) => {
    setSelectedOption(optionId);

    // Update answer
    const newAnswers = [...answers];
    const existingAnswerIndex = newAnswers.findIndex(
      (a) => a.questionId === questions[currentQuestionIndex].id
    );

    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex] = {
        questionId: questions[currentQuestionIndex].id,
        optionId,
      };
    } else {
      newAnswers.push({
        questionId: questions[currentQuestionIndex].id,
        optionId,
      });
    }

    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (!selectedOption) return;

    if (currentQuestionIndex < questions.length - 1) {
      // Next question
      setCurrentQuestionIndex(currentQuestionIndex + 1);

      // Check if next question already has an answer
      const nextQuestion = questions[currentQuestionIndex + 1];
      const existingAnswer = answers.find((a) => a.questionId === nextQuestion.id);
      setSelectedOption(existingAnswer?.optionId || null);
    } else {
      // Show loading then result
      setCurrentPage('loading');

      setTimeout(() => {
        const diagnosisResult = calculateResult(answers);
        setResult(diagnosisResult);
        setCurrentPage('result');
      }, 2500);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);

      // Restore previous answer
      const prevQuestion = questions[currentQuestionIndex - 1];
      const existingAnswer = answers.find((a) => a.questionId === prevQuestion.id);
      setSelectedOption(existingAnswer?.optionId || null);
    }
  };

  const handleRestart = () => {
    setCurrentPage('home');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedOption(null);
    setResult(null);
  };

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {currentPage === 'home' && (
          <HomePage key="home" onStart={handleStart} />
        )}

        {currentPage === 'question' && (
          <QuestionPage
            key={`question-${currentQuestionIndex}`}
            question={questions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={questions.length}
            selectedOption={selectedOption}
            onSelect={handleSelectOption}
            onNext={handleNext}
            onPrevious={handlePrevious}
            canGoNext={selectedOption !== null}
            canGoPrevious={currentQuestionIndex > 0}
          />
        )}

        {currentPage === 'loading' && <LoadingPage key="loading" />}

        {currentPage === 'result' && result && (
          <ResultPage key="result" result={result} onRestart={handleRestart} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
