import type { Flashcard, StudyDocument, StudySessionLog, StudyTask } from '../types/study';

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function calculateNextReview(
  currentMastery: number,
  currentIntervalDays: number,
  rating: 'again' | 'good' | 'easy'
): { mastery: number; nextIntervalDays: number } {
  if (rating === 'again') {
    return {
      mastery: Math.max(10, currentMastery - 25),
      nextIntervalDays: 1,
    };
  }
  if (rating === 'good') {
    return {
      mastery: Math.min(100, currentMastery + 18),
      nextIntervalDays: Math.max(2, Math.round(currentIntervalDays * 1.8)),
    };
  }
  return {
    mastery: Math.min(100, currentMastery + 30),
    nextIntervalDays: Math.max(4, Math.round(currentIntervalDays * 2.5)),
  };
}

export interface AnalyticsSummary {
  totalMinutes: number;
  totalHoursLabel: string;
  masteredCardsCount: number;
  totalCardsCount: number;
  completedTasksCount: number;
  totalTasksCount: number;
  averageMastery: number;
}

export function computeAnalyticsSummary(
  sessions: StudySessionLog[],
  flashcards: Flashcard[],
  tasks: StudyTask[],
  documents: StudyDocument[]
): AnalyticsSummary {
  const totalMinutes = sessions.reduce((acc, s) => acc + s.minutes, 0);
  const totalHoursLabel = (totalMinutes / 60).toFixed(1);
  const masteredCardsCount = flashcards.filter((c) => c.mastery >= 80).length;
  const completedTasksCount = tasks.filter((t) => t.completed).length;
  const averageMastery =
    documents.length > 0
      ? Math.round(documents.reduce((sum, d) => sum + d.masteryPercent, 0) / documents.length)
      : 0;

  return {
    totalMinutes,
    totalHoursLabel,
    masteredCardsCount,
    totalCardsCount: flashcards.length,
    completedTasksCount,
    totalTasksCount: tasks.length,
    averageMastery,
  };
}
