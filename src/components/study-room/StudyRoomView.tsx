import { Minimize2, PanelLeft, Pause, Play } from 'lucide-react';
import { useState } from 'react';
import { useStudyStore } from '../../store/useStudyStore';
import { formatTimer } from '../../utils/studyMath';
import { UploadDocumentModal } from '../UploadDocumentModal';
import { ChatInterface } from './ChatInterface';
import { DocumentViewer } from './DocumentViewer';
import { Sidebar } from './Sidebar';
import { StudyToolsPanel } from './StudyToolsPanel';

export function StudyRoomView() {
  const {
    documents,
    activeDocumentId,
    focusMode,
    setFocusMode,
    pomodoroSecondsLeft,
    pomodoroRunning,
    togglePomodoroRunning,
  } = useStudyStore();

  const [uploadOpen, setUploadOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [mobilePane, setMobilePane] = useState<'doc' | 'chat' | 'tools'>('chat');
  const [draftPrompt, setDraftPrompt] = useState('');

  const activeDocument =
    documents.find((d) => d.id === activeDocumentId) || documents[0];

  return (
    <div
      className={`flex flex-col ${
        focusMode
          ? 'min-h-screen lg:h-screen lg:overflow-hidden'
          : 'min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] lg:overflow-hidden'
      } bg-[#F7F8FA] dark:bg-[#0B111B]`}
    >
      {/* Minimal Focus Mode Exit & Timer Strip */}
      {focusMode ? (
        <div className="px-4 sm:px-6 h-12 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#131C2B]/80 backdrop-blur-md flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-sm font-semibold text-[#1E3A5F] dark:text-[#7EC4A8] shrink-0">
              Focus Mode
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {activeDocument.title}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-700 dark:text-slate-200">
              <span>{formatTimer(pomodoroSecondsLeft)}</span>
              <button
                type="button"
                aria-label={pomodoroRunning ? 'Tạm dừng Pomodoro' : 'Bắt đầu Pomodoro'}
                onClick={togglePomodoroRunning}
                className="p-1.5 rounded-md hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
              >
                {pomodoroRunning ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFocusMode(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              <span>Thoát Focus Mode</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="lg:hidden px-4 py-2.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-[#131C2B]/70 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-200 shrink-0"
          >
            <PanelLeft className="w-4 h-4" />
            <span>Tài liệu ({documents.length})</span>
          </button>

          <div
            role="tablist"
            aria-label="Chuyển vùng làm việc trên di động"
            className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800"
          >
            {[
              { id: 'doc' as const, label: 'Tài liệu' },
              { id: 'chat' as const, label: 'Gia sư' },
              { id: 'tools' as const, label: 'Công cụ' },
            ].map((pane) => (
              <button
                key={pane.id}
                role="tab"
                aria-selected={mobilePane === pane.id}
                type="button"
                onClick={() => setMobilePane(pane.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md whitespace-nowrap ${
                  mobilePane === pane.id
                    ? 'bg-white dark:bg-[#131C2B] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {pane.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Study Room Grid */}
      <div className="flex-1 min-h-0 flex">
        {!focusMode && (
          <Sidebar
            onOpenUpload={() => setUploadOpen(true)}
            mobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />
        )}

        <main
          className={`flex-1 min-h-0 p-3 sm:p-4 grid gap-4 ${
            focusMode
              ? 'grid-cols-1 lg:grid-cols-12 max-w-[1440px] w-full mx-auto'
              : 'grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.05fr)_328px]'
          }`}
        >
          <div
            className={`min-h-[420px] lg:min-h-0 h-full ${
              focusMode
                ? 'lg:col-span-6'
                : mobilePane === 'doc'
                  ? 'block'
                  : 'hidden lg:block'
            }`}
          >
            <DocumentViewer
              document={activeDocument}
              onAskAboutChunk={(prompt) => {
                setDraftPrompt(prompt);
                setMobilePane('chat');
              }}
            />
          </div>

          <div
            className={`min-h-[460px] lg:min-h-0 h-full ${
              focusMode
                ? 'lg:col-span-6'
                : mobilePane === 'chat'
                  ? 'block'
                  : 'hidden lg:block'
            }`}
          >
            <ChatInterface
              document={activeDocument}
              draftPrompt={draftPrompt}
              onClearDraftPrompt={() => setDraftPrompt('')}
            />
          </div>

          {!focusMode && (
            <div
              className={`min-h-[420px] lg:min-h-0 h-full ${
                mobilePane === 'tools' ? 'block' : 'hidden lg:block'
              }`}
            >
              <StudyToolsPanel document={activeDocument} />
            </div>
          )}
        </main>
      </div>

      <UploadDocumentModal
        isOpen={uploadOpen}
        onClose={() => setUploadOpen(false)}
      />
    </div>
  );
}
