import {
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useStudyStore } from '../../store/useStudyStore';
import type { QuizQuestion, StudyDocument, StudyToolTab } from '../../types/study';
import { formatTimer } from '../../utils/studyMath';

interface StudyToolsPanelProps {
  document: StudyDocument;
}

const TOOL_TABS: Array<{ id: StudyToolTab; label: string }> = [
  { id: 'flashcards', label: 'Flashcards' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'pomodoro', label: 'Pomodoro' },
  { id: 'plan', label: 'Kế hoạch' },
];

export function StudyToolsPanel({ document }: StudyToolsPanelProps) {
  const {
    activeToolTab,
    setActiveToolTab,
    persona,
    flashcards,
    addFlashcards,
    reviewFlashcard,
    quizzesByDoc,
    setQuizForDoc,
    tasks,
    addStudyTask,
    toggleTaskComplete,
    deleteStudyTask,
    pomodoroMode,
    pomodoroSecondsLeft,
    pomodoroRunning,
    completedPomodoros,
    togglePomodoroRunning,
    resetPomodoro,
  } = useStudyStore();

  // Flashcard local state
  const docCards = flashcards.filter((c) => c.documentId === document.id);
  const displayCards = docCards.length > 0 ? docCards : flashcards;
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [generatingCards, setGeneratingCards] = useState(false);
  const [toolError, setToolError] = useState<string | null>(null);

  // Quiz local state
  const quizList = quizzesByDoc[document.id] || [];
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [generatingQuiz, setGeneratingQuiz] = useState(false);

  // Plan local state
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('2026-12-07');

  const safeCardIdx = displayCards.length > 0 ? cardIdx % displayCards.length : 0;
  const currentCard = displayCards[safeCardIdx];

  const handleGenerateFlashcards = async () => {
    setToolError(null);
    setGeneratingCards(true);
    try {
      const res = await fetch('/api/ai/generate-study-aid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'flashcards',
          documentTitle: document.title,
          content: document.content,
          persona,
        }),
      });
      const data = (await res.json()) as {
        cards?: Array<{ topic: string; front: string; back: string }>;
        error?: string;
      };
      if (!res.ok || !data.cards) {
        setToolError(data.error || 'Không thể tạo Flashcards.');
        return;
      }
      addFlashcards(document.id, data.cards);
      setCardIdx(0);
      setFlipped(false);
    } catch {
      setToolError('Lỗi kết nối khi tạo Flashcards.');
    } finally {
      setGeneratingCards(false);
    }
  };

  const handleGenerateQuiz = async () => {
    setToolError(null);
    setGeneratingQuiz(true);
    try {
      const res = await fetch('/api/ai/generate-study-aid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'quiz',
          documentTitle: document.title,
          content: document.content,
          persona,
        }),
      });
      const data = (await res.json()) as {
        questions?: Array<Omit<QuizQuestion, 'id'>>;
        error?: string;
      };
      if (!res.ok || !data.questions) {
        setToolError(data.error || 'Không thể tạo bộ Quiz.');
        return;
      }
      const mapped: QuizQuestion[] = data.questions.map((q, i) => ({
        ...q,
        id: `q-${Date.now()}-${i}`,
      }));
      setQuizForDoc(document.id, mapped);
      setSelectedAnswers({});
    } catch {
      setToolError('Lỗi kết nối khi tạo Quiz.');
    } finally {
      setGeneratingQuiz(false);
    }
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    addStudyTask({
      title: newTaskTitle.trim(),
      subject: document.subject,
      dueDate: newTaskDate,
      durationMinutes: 30,
      priority: 'medium',
      source: 'user',
    });
    setNewTaskTitle('');
  };

  return (
    <aside
      aria-label="Công cụ học tập"
      className="flex flex-col h-full bg-white dark:bg-[#131C2B] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
    >
      {/* Segmented Tool Tabs */}
      <div className="p-2 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50">
        <div role="tablist" aria-label="Công cụ ôn tập" className="flex items-center justify-between gap-1">
          {TOOL_TABS.map((tab) => {
            const active = activeToolTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveToolTab(tab.id)}
                className={`py-1.5 px-2.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#131C2B] text-[#1E3A5F] dark:text-white shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {toolError && (
          <div
            role="alert"
            className="text-xs text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 rounded-lg px-3 py-2"
          >
            {toolError}
          </div>
        )}

        {/* TAB 1: FLASHCARDS */}
        {activeToolTab === 'flashcards' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {displayCards.length > 0
                  ? `Thẻ ${safeCardIdx + 1} / ${displayCards.length}`
                  : 'Chưa có thẻ nào'}
              </span>
              <button
                type="button"
                onClick={handleGenerateFlashcards}
                disabled={generatingCards}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D6B59] dark:text-[#7EC4A8] hover:underline disabled:opacity-50 cursor-pointer"
              >
                {generatingCards && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>AI Tạo thẻ mới</span>
              </button>
            </div>

            {currentCard ? (
              <>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="w-full min-h-[190px] text-left rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 p-5 flex flex-col justify-between gap-4 hover:border-[#3D6B59] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="truncate">{currentCard.topic}</span>
                    <span className="whitespace-nowrap shrink-0">
                      {flipped ? 'Mặt sau' : 'Mặt trước'}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {flipped ? currentCard.back : currentCard.front}
                  </p>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    Độ thuộc: {currentCard.mastery}% · Ôn lại sau {currentCard.nextIntervalDays} ngày
                  </div>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      reviewFlashcard(currentCard.id, 'again');
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className="py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Chưa nhớ
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      reviewFlashcard(currentCard.id, 'good');
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className="py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Nhớ vừa
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      reviewFlashcard(currentCard.id, 'easy');
                      setFlipped(false);
                      setCardIdx((i) => i + 1);
                    }}
                    className="py-2 text-xs font-semibold rounded-lg bg-[#3D6B59] text-white hover:bg-[#315849] cursor-pointer"
                  >
                    Rất chắc
                  </button>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    aria-label="Thẻ trước"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) =>
                        (i - 1 + displayCards.length) % displayCards.length
                      );
                    }}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Thẻ tiếp theo"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % displayCards.length);
                    }}
                    className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Nhấn "AI Tạo thẻ mới" để tạo bộ Flashcards từ tài liệu này.
              </p>
            )}
          </div>
        )}

        {/* TAB 2: QUIZ */}
        {activeToolTab === 'quiz' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {quizList.length} câu hỏi kiểm tra
              </span>
              <button
                type="button"
                onClick={handleGenerateQuiz}
                disabled={generatingQuiz}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D6B59] dark:text-[#7EC4A8] hover:underline disabled:opacity-50 cursor-pointer"
              >
                {generatingQuiz && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>AI Tạo Quiz mới</span>
              </button>
            </div>

            {quizList.length === 0 ? (
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-5 text-center space-y-3">
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Chưa có câu hỏi trắc nghiệm cho tài liệu này.
                </p>
                <button
                  type="button"
                  onClick={handleGenerateQuiz}
                  disabled={generatingQuiz}
                  className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#1E3A5F] text-white dark:bg-[#3D6B59] cursor-pointer"
                >
                  Tạo Quiz tự động
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                {quizList.map((q, qIdx) => {
                  const picked = selectedAnswers[q.id];
                  const answered = picked !== undefined;
                  return (
                    <div
                      key={q.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5"
                    >
                      <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                        Câu {qIdx + 1}: {q.question}
                      </p>
                      <div className="space-y-1.5">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = picked === optIdx;
                          const isRight = q.correctIndex === optIdx;
                          let style =
                            'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800';
                          if (answered) {
                            if (isRight) {
                              style =
                                'border-[#3D6B59] bg-[#3D6B59]/12 text-[#2E5949] dark:text-[#7EC4A8] font-medium';
                            } else if (isSelected) {
                              style =
                                'border-red-400 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300';
                            }
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              onClick={() =>
                                setSelectedAnswers((prev) => ({
                                  ...prev,
                                  [q.id]: optIdx,
                                }))
                              }
                              className={`w-full text-left px-3 py-2 text-xs rounded-lg border transition-colors cursor-pointer ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 pt-1">
                          {picked === q.correctIndex ? 'Chính xác: ' : 'Gợi ý đáp án: '}
                          {q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: POMODORO */}
        {activeToolTab === 'pomodoro' && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 text-center space-y-4">
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => resetPomodoro('focus')}
                className={`px-3 py-1 text-xs font-medium rounded-lg cursor-pointer ${
                  pomodoroMode === 'focus'
                    ? 'bg-[#1E3A5F] text-white dark:bg-[#3D6B59]'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Tập trung 25p
              </button>
              <button
                type="button"
                onClick={() => resetPomodoro('break')}
                className={`px-3 py-1 text-xs font-medium rounded-lg cursor-pointer ${
                  pomodoroMode === 'break'
                    ? 'bg-[#1E3A5F] text-white dark:bg-[#3D6B59]'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Nghỉ ngắn 5p
              </button>
            </div>

            <div className="font-mono text-4xl font-bold text-slate-900 dark:text-white tabular-nums py-2">
              {formatTimer(pomodoroSecondsLeft)}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={togglePomodoroRunning}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1E3A5F] text-white dark:bg-[#3D6B59] cursor-pointer"
              >
                {pomodoroRunning ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Tạm dừng</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Bắt đầu</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Đặt lại đồng hồ"
                onClick={() => resetPomodoro()}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              Đã hoàn thành {completedPomodoros} phiên Pomodoro tuần này
            </p>
          </div>
        )}

        {/* TAB 4: STUDY PLAN */}
        {activeToolTab === 'plan' && (
          <div className="space-y-4">
            <form onSubmit={handleAddTask} className="space-y-2">
              <label htmlFor="new-task-input" className="sr-only">
                Thêm nhiệm vụ học tập mới
              </label>
              <input
                id="new-task-input"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Thêm mục tiêu ôn tập..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
              />
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  aria-label="Hạn hoàn thành"
                  value={newTaskDate}
                  onChange={(e) => setNewTaskDate(e.target.value)}
                  className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 tabular-nums"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#1E3A5F] text-white dark:bg-[#3D6B59] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Thêm</span>
                </button>
              </div>
            </form>

            <ul className="space-y-2">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs"
                >
                  <button
                    type="button"
                    aria-label={`Hoàn thành: ${task.title}`}
                    onClick={() => toggleTaskComplete(task.id)}
                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 cursor-pointer ${
                      task.completed
                        ? 'bg-[#3D6B59] border-[#3D6B59] text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {task.completed && <Check className="w-3 h-3" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`font-medium leading-snug ${
                        task.completed
                          ? 'line-through text-slate-400'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                      {task.dueDate} · {task.durationMinutes}p
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Xóa nhiệm vụ: ${task.title}`}
                    onClick={() => deleteStudyTask(task.id)}
                    className="p-1 text-slate-400 hover:text-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
