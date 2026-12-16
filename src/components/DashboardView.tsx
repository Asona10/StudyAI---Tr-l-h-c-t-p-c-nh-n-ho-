import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sun,
} from 'lucide-react';
import { useState } from 'react';
import { HERO_BANNER_IMAGE, STUDENT_AVATAR_IMAGE } from '../data/seedData';
import { useStudyStore } from '../store/useStudyStore';
import type { PersonaType } from '../types/study';
import { computeAnalyticsSummary, formatTimer } from '../utils/studyMath';
import { UploadDocumentModal } from './UploadDocumentModal';

const PERSONA_OPTIONS: Array<{ id: PersonaType; label: string }> = [
  { id: 'high_school', label: 'Học sinh Cấp 3' },
  { id: 'university', label: 'Sinh viên ĐH' },
  { id: 'self_learner', label: 'Người tự học' },
];

export function DashboardView() {
  const {
    theme,
    toggleTheme,
    persona,
    setPersona,
    documents,
    activeDocumentId,
    setActiveDocument,
    setActiveView,
    flashcards,
    tasks,
    toggleTaskComplete,
    sessions,
    pomodoroSecondsLeft,
    pomodoroMode,
    pomodoroRunning,
    togglePomodoroRunning,
    resetPomodoro,
  } = useStudyStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);

  const summary = computeAnalyticsSummary(sessions, flashcards, tasks, documents);
  const activeDoc =
    documents.find((d) => d.id === activeDocumentId) || documents[0];

  const filteredDocs = documents.filter((doc) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      doc.title.toLowerCase().includes(q) ||
      doc.subject.toLowerCase().includes(q)
    );
  });

  const handleOpenStudyRoom = (docId: string) => {
    setActiveDocument(docId);
    setActiveView('study-room');
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Workspace Toolbar: Persona Switcher + Theme Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={STUDENT_AVATAR_IMAGE}
            alt="Ảnh đại diện học viên"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-700"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Không gian học tập cá nhân
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chế độ gia sư Socratic điều chỉnh theo cấp độ người học
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Chọn đối tượng học tập"
            className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80"
          >
            {PERSONA_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPersona(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  persona === opt.id
                    ? 'bg-white dark:bg-[#131C2B] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2B] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span>Sáng</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>Tối</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Hero Split Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#1E3A5F] text-white min-h-[260px] flex flex-col justify-end p-6 sm:p-8">
          <img
            src={HERO_BANNER_IMAGE}
            alt="Góc học tập yên tĩnh với ánh sáng tự nhiên"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B111B]/90 via-[#0B111B]/55 to-[#0B111B]/20" />
          <div className="relative z-10 max-w-xl space-y-3">
            <p className="text-xs font-medium text-slate-200">
              Tiếp tục phiên học gần nhất · {activeDoc.subject}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white [text-wrap:balance]">
              Học sâu qua đối thoại Socratic thay vì đọc thụ động
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Đặt câu hỏi trực tiếp trên tài liệu <strong>{activeDoc.title}</strong>, nhận gợi ý từng bước và tự động tạo Flashcards ghi nhớ chủ động.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleOpenStudyRoom(activeDoc.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#3D6B59] hover:bg-[#315849] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Mở phòng học AI</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-white/15 hover:bg-white/25 text-white backdrop-blur-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Tải tài liệu mới</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Hero Bento: Pomodoro & Active Tasks */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 flex flex-col justify-between gap-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Đồng hồ Pomodoro
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {pomodoroMode === 'focus'
                  ? 'Phiên tập trung 25 phút'
                  : 'Nghỉ ngắn 5 phút'}
              </p>
            </div>
            <div className="font-mono text-3xl font-semibold tracking-tight text-[#1E3A5F] dark:text-[#6BA38E] tabular-nums">
              {formatTimer(pomodoroSecondsLeft)}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePomodoroRunning}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#162C49] dark:bg-[#3D6B59] dark:hover:bg-[#315849] transition-colors cursor-pointer"
            >
              {pomodoroRunning ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Bắt đầu tập trung</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => resetPomodoro('focus')}
              aria-label="Đặt lại đồng hồ Pomodoro"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="border-t border-slate-200/80 dark:border-slate-800/80 pt-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Kế hoạch sắp tới
              </h3>
              <button
                type="button"
                onClick={() => handleOpenStudyRoom(activeDoc.id)}
                className="text-xs font-medium text-[#3D6B59] dark:text-[#6BA38E] hover:underline cursor-pointer"
              >
                Quản lý lịch
              </button>
            </div>
            <ul className="space-y-2">
              {tasks.slice(0, 3).map((task) => (
                <li key={task.id} className="flex items-center gap-3 text-sm">
                  <button
                    type="button"
                    aria-label={`Đánh dấu hoàn thành: ${task.title}`}
                    onClick={() => toggleTaskComplete(task.id)}
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                      task.completed
                        ? 'bg-[#3D6B59] border-[#3D6B59] text-white'
                        : 'border-slate-300 dark:border-slate-600 hover:border-[#3D6B59]'
                    }`}
                  >
                    {task.completed && <Check className="w-3.5 h-3.5" />}
                  </button>
                  <span
                    className={`flex-1 truncate ${
                      task.completed
                        ? 'line-through text-slate-400 dark:text-slate-500'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {task.title}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    {task.dueDate.slice(5)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4-column Tabular KPI Strip */}
      <section
        aria-label="Chỉ số học tập tổng quan"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tổng thời gian tập trung
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.totalHoursLabel} giờ
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Flashcards đã thuộc vững
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.masteredCardsCount} / {summary.totalCardsCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Mức độ nắm vững trung bình
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.averageMastery}%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Nhiệm vụ đã hoàn thành
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.completedTasksCount} / {summary.totalTasksCount}
          </p>
        </div>
      </section>

      {/* Document Library Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Thư viện tài liệu học tập
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Mỗi tài liệu được tách đoạn thông minh (RAG) để gia sư AI trích dẫn chính xác
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Tìm kiếm tài liệu"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên hoặc môn học..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#131C2B] text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
              />
            </div>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#162C49] dark:bg-[#3D6B59] dark:hover:bg-[#315849] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm tài liệu</span>
            </button>
          </div>
        </div>

        {filteredDocs.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Không tìm thấy tài liệu phù hợp với "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#3D6B59] dark:text-[#6BA38E] hover:underline cursor-pointer"
            >
              Xóa bộ lọc tìm kiếm
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => (
              <article
                key={doc.id}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[16/10] w-full bg-slate-100 dark:bg-slate-900 overflow-hidden relative">
                  {doc.coverImage ? (
                    <img
                      src={doc.coverImage}
                      alt={doc.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1E3A5F]/15 via-[#3D6B59]/10 to-slate-200/40 dark:from-[#1E3A5F]/40 dark:to-slate-900 p-6 text-center">
                      <BookOpen className="w-8 h-8 text-[#1E3A5F] dark:text-[#6BA38E] mb-2" />
                      <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {doc.subject}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{doc.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{doc.chunks.length} đoạn RAG</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{doc.masteryPercent}% nắm vững</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white leading-snug">
                      {doc.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {doc.summary || doc.content.replace(/^#+\s*/gm, '').slice(0, 140)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {doc.lastStudiedAt}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenStudyRoom(doc.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] dark:text-[#6BA38E] hover:underline cursor-pointer"
                    >
                      <span>Học với AI</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <UploadDocumentModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={() => setActiveView('study-room')}
      />
    </main>
  );
}
