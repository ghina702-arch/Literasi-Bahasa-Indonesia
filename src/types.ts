export interface QuizOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: 'mcq' | 'open';
  text: string;
  options?: QuizOption[];
  correctAnswer: string;
  explanation: string;
}

export interface LiteracyTest {
  title: string;
  theme: string;
  readingPassage: string;
  questions: Question[];
}

export type AppState = 'HOME' | 'LOADING' | 'QUIZ' | 'RESULT';

export const THEMES = [
  { id: 'budaya', name: 'Budaya & Tradisi', icon: 'Globe' },
  { id: 'teknologi', name: 'Teknologi & Digital', icon: 'Cpu' },
  { id: 'lingkungan', name: 'Lingkungan Hidup', icon: 'Leaf' },
  { id: 'ekonomi', name: 'Ekonomi Nasional', icon: 'TrendingUp' },
  { id: 'sastra', name: 'Sastra Indonesia', icon: 'BookOpen' },
  { id: 'kesehatan', name: 'Kesehatan Masyarakat', icon: 'HeartPulse' },
];
