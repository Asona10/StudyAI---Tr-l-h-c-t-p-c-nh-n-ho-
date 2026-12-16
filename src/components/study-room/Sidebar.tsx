import { BookOpen, Maximize2, Moon, Plus, Sun, X } from 'lucide-react';
import { useStudyStore } from '../../store/useStudyStore';
import type { PersonaType } from '../../types/study';

interface SidebarProps {
  onOpenUpload: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const PERSONA_OPTIONS: Array<{ id: PersonaType; label: string }> = [
  { id: 'high_school', label: 'Học sinh Cấp 3' },
  { id: 'university', label: 'Sinh viên ĐH' },
  { id: 'self_learner', label: 'Người tự học' },
];

export function Sidebar({
  onOpenUpload,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const {
    documents,
    activeDocumentId,
    setActiveDocument,
    persona,
    setPersona,
    theme,
    toggleTheme,
    setFocusMode,
  } = useStudyStore();

  const content = (
    <div className="h-full flex flex-col justify-between p-4 gap-5 backdrop-blur-xl bg-white/80 dark:bg-[#131C2B]/80 border-r border-slate-200/80 dark:border-slate-800/80">
      <div className="space-y-5 overflow-y-auto pr-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
            Tài liệu học tập
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onOpenUpload}
              aria-label="Thêm tài liệu mới"
              className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Đóng thanh tài liệu"
              className="lg:hidden p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <nav aria-label="Danh sách tài liệu" className="space-y-1.5">
          {documents.map((doc) => {
            const isActive = doc.id === activeDocumentId;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => {
                  setActiveDocument(doc.id);
                  onCloseMobile();
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex items-start gap-2.5 ${
                  isActive
                    ? 'bg-[#1E3A5F] text-white dark:bg-[#3D6B59]'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70'
                }`}
              >
                <BookOpen className="w-4 h-4 mt-0.5 shrink-0 opacity-85" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold truncate">{doc.title}</p>
                  <p
                    className={`text-[11px] mt-0.5 truncate ${
                      isActive
                        ? 'text-slate-200'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {doc.subject} · {doc.chunks.length} đoạn
                  </p>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2">
          <label
            htmlFor="sidebar-persona-select"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
          >
            Tông giọng gia sư AI
          </label>
          <select
            id="sidebar-persona-select"
            value={persona}
            onChange={(e) => setPersona(e.target.value as PersonaType)}
            className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
          >
            {PERSONA_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-2">
        <button
          type="button"
          onClick={() => setFocusMode(true)}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg bg-[#3D6B59]/15 text-[#2E5949] dark:text-[#7EC4A8] hover:bg-[#3D6B59]/25 transition-colors cursor-pointer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Bật Focus Mode</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>Giao diện Sáng</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>Giao diện Tối</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-full">{content}</aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div className="w-72 max-w-[85vw] h-full shadow-2xl">{content}</div>
          <button
            type="button"
            aria-label="Đóng nền"
            onClick={onCloseMobile}
            className="flex-1 bg-slate-950/40 backdrop-blur-xs"
          />
        </div>
      )}
    </>
  );
}
