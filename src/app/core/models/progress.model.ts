import { QuestionCategory } from './question.model';

export type ProgressStatus = 'KNOWN' | 'UNKNOWN';

export interface UserProgress {
  questionId: number;
  status: ProgressStatus;
  updatedAt: string;
}

export interface CategoryStats {
  category: QuestionCategory;
  total: number;
  known: number;
  unknown: number;
  percentage: number;
}

export interface GlobalStats {
  total: number;
  known: number;
  unknown: number;
  untouched: number;
  byCategory: CategoryStats[];
}