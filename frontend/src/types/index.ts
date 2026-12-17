export type UserRole = 'student' | 'teacher' | 'parent' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface StudentProfile {
  studentId: string;
  learningPreferences: ('visual' | 'text' | 'audio' | 'interactive')[];
  strengths: string[];
  areasForSupport: string[];
  learningPace: 'slow' | 'moderate' | 'fast';
  focusPattern: 'short-bursts' | 'sustained' | 'fluctuating';
  preferredSessionDuration: number;
  recentPerformance: number;
  aiPersonalizationSummary: string;
}

export interface LearningActivity {
  id: string;
  date: string;
  subject: string;
  lesson: string;
  duration: number;
  score: number;
  focusLevel: number;
}

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: number;
  learningStyle: string;
  subject: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  earned: boolean;
  date?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  actions?: { label: string; type: string }[];
}

export interface ModelMetric {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  rocAuc: number;
  trainingTime: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'lesson' | 'achievement' | 'reminder' | 'teacher';
}
