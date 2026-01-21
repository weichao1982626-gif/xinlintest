
export enum View {
  Home = 'home',
  Config = 'config',
  Quiz = 'quiz',
  Result = 'result'
}

export type TestCategory = 'enneagram' | 'love' | 'boundary';

export interface TestInfo {
  id: TestCategory;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Option {
  id: string;
  text: string;
  score: Record<string, number>;
}

export interface QuizState {
  category: TestCategory;
  totalQuestions: number;
  currentIndex: number;
  questions: Question[];
  answers: Record<number, string>;
}

export interface TestResult {
  title: string;
  summary: string;
  details: string[];
  mangaPrompts: string[];
}
