import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Question, Option } from '../types';
import { getIcon } from '../utils/iconMap';

interface QuestionPageProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  selectedOption: string | null;
  onSelect: (optionId: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  canGoNext: boolean;
  canGoPrevious: boolean;
}

export default function QuestionPage({
  question,
  currentIndex,
  totalQuestions,
  selectedOption,
  onSelect,
  onNext,
  onPrevious,
  canGoNext,
  canGoPrevious,
}: QuestionPageProps) {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-500">
              質問 {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-sm text-sakura-600 font-medium">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-sakura-400 to-sakura-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
              {question.text}
            </h2>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {question.options.map((option: Option) => {
                const Icon = getIcon(option.icon || 'Circle');
                const isSelected = selectedOption === option.id;

                return (
                  <motion.button
                    key={option.id}
                    onClick={() => onSelect(option.id)}
                    className={`card-hover text-left p-6 ${
                      isSelected
                        ? 'ring-2 ring-sakura-500 bg-gradient-to-br from-sakura-50 to-white'
                        : ''
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 rounded-soft ${
                          isSelected
                            ? 'bg-sakura-500 text-white'
                            : 'bg-sakura-100 text-sakura-600'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <p
                          className={`font-medium ${
                            isSelected ? 'text-sakura-700' : 'text-gray-700'
                          }`}
                        >
                          {option.text}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center gap-4">
              <button
                onClick={onPrevious}
                disabled={!canGoPrevious}
                className={`btn-secondary inline-flex items-center gap-2 ${
                  !canGoPrevious ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
                戻る
              </button>

              <button
                onClick={onNext}
                disabled={!canGoNext}
                className={`btn-primary inline-flex items-center gap-2 ${
                  !canGoNext ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {currentIndex === totalQuestions - 1 ? '結果を見る' : '次へ'}
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
