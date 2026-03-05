import { Question, QuestionCategory } from './question.model';

export interface SaveSessionRequest {
  category?: QuestionCategory;
  score: number;
  totalQuestions: number;
  durationSeconds: number;
  unknownQuestionIds: number[];
}

export interface SessionResponse {
  id: number;
  category?: QuestionCategory;
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  createdAt: string;
  unknownQuestions: Question[];
}