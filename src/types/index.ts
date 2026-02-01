export interface Question {
  id: number;
  text: string;
  category: QuestionCategory;
  options: Option[];
}

export interface Option {
  id: string;
  text: string;
  icon?: string;
  scores: SkinTypeScores;
}

export interface SkinTypeScores {
  dry_sensitive: number;
  oily_trouble: number;
  combination: number;
  aging_care: number;
  clear_glow: number;
  calm_hydration: number;
  [key: string]: number;
}

export type QuestionCategory =
  | 'skin_type'
  | 'skin_concern'
  | 'lifestyle'
  | 'skincare_routine'
  | 'seasonal'
  | 'age';

export interface Answer {
  questionId: number;
  optionId: string;
}

export interface SkinType {
  id: string;
  name: string;
  nameJa: string;
  description: string;
  characteristics: string[];
  recommendedRoutine: {
    morning: string[];
    evening: string[];
  };
  precautions: string[];
  products: RecommendedProduct[];
  seasonalTips: {
    spring: string;
    summer: string;
    autumn: string;
    winter: string;
  };
}

export interface RecommendedProduct {
  brand: string;
  name: string;
  category: string;
  description: string;
}

export type PageType = 'home' | 'question' | 'loading' | 'result';

export interface AppState {
  currentPage: PageType;
  answers: Answer[];
  currentQuestionIndex: number;
  result: SkinType | null;
}
