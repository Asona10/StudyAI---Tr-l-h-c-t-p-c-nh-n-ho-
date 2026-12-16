export type PersonaType = 'high_school' | 'university' | 'self_learner';

export type AppView = 'home' | 'dashboard' | 'study-room' | 'analytics' | 'blueprint';

export type StudyToolTab = 'flashcards' | 'quiz' | 'pomodoro' | 'plan';

export interface DocumentChunk {
  id: string;
  index: number;
  heading: string;
  content: string;
  wordCount: number;
}

export interface RetrievedChunk extends DocumentChunk {
  score: number;
}

export interface StudyDocument {
  id: string;
  title: string;
  subject: string;
  coverImage?: string;
  sourceType: 'seed' | 'text' | 'markdown' | 'pdf';
  content: string;
  chunks: DocumentChunk[];
  summary?: string;
  masteryPercent: number;
  lastStudiedAt: string;
  createdAt: string;
}

export interface ToolActionRecord {
  id: string;
  type: 'flashcards_created' | 'deadline_added';
  label: string;
  count?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  citedChunks?: RetrievedChunk[];
  toolActions?: ToolActionRecord[];
  isError?: boolean;
}

export interface Flashcard {
  id: string;
  documentId: string;
  topic: string;
  front: string;
  back: string;
  mastery: number; // 0 to 100
  nextIntervalDays: number;
  lastReviewedAt?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudyTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  durationMinutes: number;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  source: 'user' | 'ai';
}

export interface StudySessionLog {
  id: string;
  date: string; // YYYY-MM-DD
  subject: string;
  minutes: number;
  focusScore: number;
}
