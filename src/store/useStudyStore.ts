import { create } from 'zustand';
import {
  SEED_CHAT_HISTORY,
  SEED_DOCUMENTS,
  SEED_FLASHCARDS,
  SEED_QUIZZES,
  SEED_SESSIONS,
  SEED_TASKS,
} from '../data/seedData';
import type {
  AppView,
  ChatMessage,
  Flashcard,
  PersonaType,
  QuizQuestion,
  StudyDocument,
  StudySessionLog,
  StudyTask,
  StudyToolTab,
} from '../types/study';
import { chunkDocument } from '../utils/rag';
import { calculateNextReview } from '../utils/studyMath';

const STORAGE_KEY = 'socratia_workspace_v1';

interface PersistedSlice {
  theme: 'light' | 'dark';
  persona: PersonaType;
  documents: StudyDocument[];
  activeDocumentId: string;
  chatHistoryByDoc: Record<string, ChatMessage[]>;
  flashcards: Flashcard[];
  quizzesByDoc: Record<string, QuizQuestion[]>;
  tasks: StudyTask[];
  sessions: StudySessionLog[];
  completedPomodoros: number;
}

function loadInitialState(): PersistedSlice {
  const defaults: PersistedSlice = {
    theme: 'light',
    persona: 'university',
    documents: SEED_DOCUMENTS,
    activeDocumentId: SEED_DOCUMENTS[0].id,
    chatHistoryByDoc: SEED_CHAT_HISTORY,
    flashcards: SEED_FLASHCARDS,
    quizzesByDoc: SEED_QUIZZES,
    tasks: SEED_TASKS,
    sessions: SEED_SESSIONS,
    completedPomodoros: 4,
  };

  if (typeof window === 'undefined') {
    return defaults;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaults;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedSlice>;
    return {
      ...defaults,
      ...parsed,
      documents:
        Array.isArray(parsed.documents) && parsed.documents.length > 0
          ? parsed.documents
          : defaults.documents,
      activeDocumentId:
        parsed.activeDocumentId || defaults.activeDocumentId,
    };
  } catch {
    return defaults;
  }
}

function persistState(slice: PersistedSlice) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slice));
  } catch {
    // Ignore storage quota issues safely
  }
}

export interface StudyStoreState extends PersistedSlice {
  activeView: AppView;
  focusMode: boolean;
  activeToolTab: StudyToolTab;
  highlightedChunkIds: string[];
  pomodoroMode: 'focus' | 'break';
  pomodoroSecondsLeft: number;
  pomodoroRunning: boolean;

  setActiveView: (view: AppView) => void;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setPersona: (persona: PersonaType) => void;
  setFocusMode: (enabled: boolean) => void;
  setActiveToolTab: (tab: StudyToolTab) => void;
  setActiveDocument: (docId: string) => void;
  setHighlightedChunks: (chunkIds: string[]) => void;

  addDocument: (input: {
    title: string;
    subject: string;
    content: string;
    sourceType: 'text' | 'markdown' | 'pdf';
  }) => StudyDocument;
  setDocumentSummary: (docId: string, summary: string) => void;

  appendChatMessage: (docId: string, msg: ChatMessage) => void;
  updateLastAssistantMessage: (
    docId: string,
    msgId: string,
    updater: (prev: ChatMessage) => ChatMessage
  ) => void;

  addFlashcards: (
    docId: string,
    cards: Array<{ topic: string; front: string; back: string }>
  ) => void;
  reviewFlashcard: (cardId: string, rating: 'again' | 'good' | 'easy') => void;

  setQuizForDoc: (docId: string, questions: QuizQuestion[]) => void;

  addStudyTask: (task: Omit<StudyTask, 'id' | 'completed'>) => void;
  toggleTaskComplete: (taskId: string) => void;
  deleteStudyTask: (taskId: string) => void;

  tickPomodoro: () => void;
  togglePomodoroRunning: () => void;
  resetPomodoro: (mode?: 'focus' | 'break') => void;
}

const initial = loadInitialState();

const syncSnapshot = (state: StudyStoreState) => {
  persistState({
    theme: state.theme,
    persona: state.persona,
    documents: state.documents,
    activeDocumentId: state.activeDocumentId,
    chatHistoryByDoc: state.chatHistoryByDoc,
    flashcards: state.flashcards,
    quizzesByDoc: state.quizzesByDoc,
    tasks: state.tasks,
    sessions: state.sessions,
    completedPomodoros: state.completedPomodoros,
  });
};

export const useStudyStore = create<StudyStoreState>((set, get) => ({
  ...initial,
  activeView: 'home',
  focusMode: false,
  activeToolTab: 'flashcards',
  highlightedChunkIds: [],
  pomodoroMode: 'focus',
  pomodoroSecondsLeft: 25 * 60,
  pomodoroRunning: false,

  setActiveView: (view) => set({ activeView: view }),

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    set({ theme: next });
    syncSnapshot(get());
  },

  setTheme: (theme) => {
    set({ theme });
    syncSnapshot(get());
  },

  setPersona: (persona) => {
    set({ persona });
    syncSnapshot(get());
  },

  setFocusMode: (enabled) => set({ focusMode: enabled }),

  setActiveToolTab: (tab) => set({ activeToolTab: tab }),

  setActiveDocument: (docId) => {
    set({
      activeDocumentId: docId,
      highlightedChunkIds: [],
    });
    syncSnapshot(get());
  },

  setHighlightedChunks: (chunkIds) => set({ highlightedChunkIds: chunkIds }),

  addDocument: ({ title, subject, content, sourceType }) => {
    const id = `doc-${Date.now()}`;
    const chunks = chunkDocument(id, content);
    const today = new Date().toISOString().slice(0, 10);
    const newDoc: StudyDocument = {
      id,
      title: title.trim(),
      subject: subject.trim() || 'Tài liệu chung',
      sourceType,
      content,
      chunks,
      masteryPercent: 20,
      lastStudiedAt: today,
      createdAt: today,
    };

    const welcomeMsg: ChatMessage = {
      id: `msg-welcome-${Date.now()}`,
      role: 'assistant',
      text: `Tài liệu **${newDoc.title}** đã được chia thành **${chunks.length} đoạn ngữ nghĩa (RAG chunks)** và sẵn sàng. Bạn muốn bắt đầu tìm hiểu khái niệm nào trước?`,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      documents: [newDoc, ...state.documents],
      activeDocumentId: newDoc.id,
      chatHistoryByDoc: {
        ...state.chatHistoryByDoc,
        [newDoc.id]: [welcomeMsg],
      },
      highlightedChunkIds: [],
    }));
    syncSnapshot(get());
    return newDoc;
  },

  setDocumentSummary: (docId, summary) => {
    set((state) => ({
      documents: state.documents.map((d) =>
        d.id === docId ? { ...d, summary } : d
      ),
    }));
    syncSnapshot(get());
  },

  appendChatMessage: (docId, msg) => {
    set((state) => ({
      chatHistoryByDoc: {
        ...state.chatHistoryByDoc,
        [docId]: [...(state.chatHistoryByDoc[docId] || []), msg],
      },
    }));
    syncSnapshot(get());
  },

  updateLastAssistantMessage: (docId, msgId, updater) => {
    set((state) => ({
      chatHistoryByDoc: {
        ...state.chatHistoryByDoc,
        [docId]: (state.chatHistoryByDoc[docId] || []).map((m) =>
          m.id === msgId ? updater(m) : m
        ),
      },
    }));
    syncSnapshot(get());
  },

  addFlashcards: (docId, cards) => {
    const created: Flashcard[] = cards.map((c, idx) => ({
      id: `fc-${Date.now()}-${idx}`,
      documentId: docId,
      topic: c.topic,
      front: c.front,
      back: c.back,
      mastery: 35,
      nextIntervalDays: 1,
    }));
    set((state) => ({
      flashcards: [...created, ...state.flashcards],
    }));
    syncSnapshot(get());
  },

  reviewFlashcard: (cardId, rating) => {
    const today = new Date().toISOString().slice(0, 10);
    set((state) => ({
      flashcards: state.flashcards.map((card) => {
        if (card.id !== cardId) return card;
        const next = calculateNextReview(
          card.mastery,
          card.nextIntervalDays,
          rating
        );
        return {
          ...card,
          mastery: next.mastery,
          nextIntervalDays: next.nextIntervalDays,
          lastReviewedAt: today,
        };
      }),
    }));
    syncSnapshot(get());
  },

  setQuizForDoc: (docId, questions) => {
    set((state) => ({
      quizzesByDoc: {
        ...state.quizzesByDoc,
        [docId]: questions,
      },
    }));
    syncSnapshot(get());
  },

  addStudyTask: (task) => {
    const newTask: StudyTask = {
      ...task,
      id: `task-${Date.now()}`,
      completed: false,
    };
    set((state) => ({
      tasks: [newTask, ...state.tasks],
    }));
    syncSnapshot(get());
  },

  toggleTaskComplete: (taskId) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
    syncSnapshot(get());
  },

  deleteStudyTask: (taskId) => {
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    }));
    syncSnapshot(get());
  },

  tickPomodoro: () => {
    const { pomodoroRunning, pomodoroSecondsLeft, pomodoroMode, activeDocumentId, documents } =
      get();
    if (!pomodoroRunning) return;

    if (pomodoroSecondsLeft > 1) {
      set({ pomodoroSecondsLeft: pomodoroSecondsLeft - 1 });
      return;
    }

    // Completed a cycle
    if (pomodoroMode === 'focus') {
      const activeDoc = documents.find((d) => d.id === activeDocumentId);
      const today = new Date().toISOString().slice(0, 10);
      set((state) => ({
        pomodoroRunning: false,
        pomodoroMode: 'break',
        pomodoroSecondsLeft: 5 * 60,
        completedPomodoros: state.completedPomodoros + 1,
        sessions: [
          ...state.sessions,
          {
            id: `sess-${Date.now()}`,
            date: today,
            subject: activeDoc?.subject || 'Tự học',
            minutes: 25,
            focusScore: 95,
          },
        ],
      }));
      syncSnapshot(get());
    } else {
      set({
        pomodoroRunning: false,
        pomodoroMode: 'focus',
        pomodoroSecondsLeft: 25 * 60,
      });
    }
  },

  togglePomodoroRunning: () =>
    set((state) => ({ pomodoroRunning: !state.pomodoroRunning })),

  resetPomodoro: (mode) => {
    const nextMode = mode || get().pomodoroMode;
    set({
      pomodoroRunning: false,
      pomodoroMode: nextMode,
      pomodoroSecondsLeft: nextMode === 'focus' ? 25 * 60 : 5 * 60,
    });
  },
}));
