export interface Question {
  id: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: string;
  explanation: string;
  category: string;
}

export interface TestResult {
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  category: string;
}

export type AppTab = 'dashboard' | 'exam' | 'tutorials' | 'leaderboard' | 'settings';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  soundEnabled: boolean;
  fontSize: 'small' | 'medium' | 'large';
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserStats {
  points: number;
  level: number;
  badges: Badge[];
  streak: number;
  lastExamDate?: string;
  completedTutorials?: string[];
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  points: number;
  level: number;
  isCurrentUser?: boolean;
}

export interface ExamHistory {
  id: string;
  date: string;
  category: string;
  difficulty: Difficulty;
  score: number;
  total: number;
  correctCategories: Record<string, number>;
  incorrectCategories: Record<string, number>;
  results: TestResult[];
}

export interface SavedExamState {
  questions: Question[];
  currentQuestionIndex: number;
  testResults: TestResult[];
  timeLeft: number;
  category: string;
  difficulty: Difficulty;
}
