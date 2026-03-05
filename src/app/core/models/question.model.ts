// ---- Enums ----

export type Difficulty = 'JUNIOR' | 'MID' | 'SENIOR';

export type QuestionCategory =
  | 'POO'
  | 'COLLECTIONS'
  | 'CONCURRENCE'
  | 'JAVA8_PLUS'
  | 'JVM'
  | 'SPRING'
  | 'DESIGN_PATTERNS'
  | 'ALGORITHMES';

// ---- Interfaces ----

export interface Question {
  id: number;
  title: string;
  answer: string;
  codeExample?: string;
  difficulty: Difficulty;
  category: QuestionCategory;
}

// ---- Utilitaires ----

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  JUNIOR: 'Débutant',
  MID: 'Intermédiaire',
  SENIOR: 'Avancé',
};

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  POO: 'Programmation Orientée Objet',
  COLLECTIONS: 'Collections',
  CONCURRENCE: 'Concurrence & Threads',
  JAVA8_PLUS: 'Java 8+',
  JVM: 'JVM & Mémoire',
  SPRING: 'Spring Framework',
  DESIGN_PATTERNS: 'Design Patterns',
  ALGORITHMES: 'Algorithmes',
};

export const ALL_CATEGORIES: QuestionCategory[] = Object.keys(CATEGORY_LABELS) as QuestionCategory[];
export const ALL_DIFFICULTIES: Difficulty[] = Object.keys(DIFFICULTY_LABELS) as Difficulty[];