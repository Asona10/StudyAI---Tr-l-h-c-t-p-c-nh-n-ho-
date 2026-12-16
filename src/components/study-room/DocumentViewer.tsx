import { BookOpenCheck, Loader2, MessageSquarePlus, Search } from 'lucide-react';
import { useState } from 'react';
import { useStudyStore } from '../../store/useStudyStore';
import type { StudyDocument } from '../../types/study';

interface DocumentViewerProps {
  document: StudyDocument;
  onAskAboutChunk: (promptText: string) => void;
}

interface SummaryResult {
  overview: string;
  keyPoints: string[];
  reviewQuestions: string[];
}

export function DocumentViewer({
  document,
  onAskAboutChunk,
}: DocumentViewerProps) {
  const persona = useStudyStore((s) => s.persona);
  const highlightedChunkIds = useStudyStore((s) => s.highlightedChunkIds);
  const setDocumentSummary = useStudyStore((s) => s.setDocumentSummary);

  const [filterText, setFilterText] = useState('');
  const [summaryData, setSummaryData] = useState<SummaryResult | null>(null);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    setSummaryError(null);
    setIsSummarizing(true);
    try {
      const res = await fetch('/api/ai/generate-study-aid', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'summary',
          documentTitle: document.title,
          content: document.content,
          persona,
        }),
      });
      const data = (await res.json()) as SummaryResult & { error?: string };
      if (!res.ok) {
        setSummaryError(data.error || 'Không thể tóm tắt tài liệu lúc này.');
        return;
      }
      setSummaryData(data);
      if (data.overview) {
        setDocumentSummary(document.id, data.overview);
      }
    } catch {
      setSummaryError('Lỗi kết nối khi tóm tắt tài liệu.');
    } finally {
      setIsSummarizing(false);
    }
  };

  const visibleChunks = document.chunks.filter((chunk) => {
    const q = filterText.trim().toLowerCase();
    if (!q) return true;
    return (
      chunk.heading.toLowerCase().includes(q) ||
      chunk.content.toLowerCase().includes(q)
    );
  });

  return (
    <section
      aria-label="Trình đọc tài liệu"
      className="flex flex-col h-full bg-white dark:bg-[#131C2B] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
    >
      {/* Header bar */}
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{document.subject}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{document.chunks.length} đoạn RAG</span>
          </div>
          <h1 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate mt-0.5">
            {document.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Tìm trong tài liệu"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Lọc nội dung..."
              className="w-36 sm:w-44 pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
            />
          </div>

          <button
            type="button"
            onClick={handleGenerateSummary}
            disabled={isSummarizing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#3D6B59]/12 text-[#2E5949] dark:text-[#7EC4A8] hover:bg-[#3D6B59]/20 transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 cursor-pointer"
          >
            {isSummarizing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <BookOpenCheck className="w-3.5 h-3.5" />
            )}
            <span>{isSummarizing ? 'Đang tóm tắt...' : 'Tóm tắt AI'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable Document Reading Area */}
      <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
        {summaryError && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 px-4 py-3 text-xs text-red-700 dark:text-red-300"
          >
            {summaryError}
          </div>
        )}

        {(summaryData || document.summary) && (
          <div className="rounded-xl border border-[#3D6B59]/30 bg-[#3D6B59]/6 dark:bg-[#3D6B59]/12 p-4 space-y-2.5 max-w-[70ch]">
            <h2 className="font-display text-xs font-semibold text-[#2E5949] dark:text-[#7EC4A8]">
              Tóm tắt trọng tâm bài học
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {summaryData?.overview || document.summary}
            </p>
            {summaryData?.keyPoints && summaryData.keyPoints.length > 0 && (
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {summaryData.keyPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            )}
            {summaryData?.reviewQuestions && summaryData.reviewQuestions.length > 0 && (
              <div className="pt-2 border-t border-[#3D6B59]/20 space-y-1">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Câu hỏi tự kiểm tra:
                </p>
                {summaryData.reviewQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onAskAboutChunk(q)}
                    className="block text-left text-xs text-[#1E3A5F] dark:text-[#7EC4A8] hover:underline cursor-pointer"
                  >
                    → {q}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {visibleChunks.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Không có đoạn nào khớp với từ khóa "{filterText}".
          </p>
        ) : (
          <div className="space-y-6 max-w-[70ch]">
            {visibleChunks.map((chunk) => {
              const isHighlighted = highlightedChunkIds.includes(chunk.id);
              return (
                <article
                  key={chunk.id}
                  id={chunk.id}
                  className={`rounded-xl p-4 transition-colors duration-200 border ${
                    isHighlighted
                      ? 'border-[#3D6B59] bg-[#3D6B59]/8 dark:bg-[#3D6B59]/18'
                      : 'border-transparent hover:border-slate-200 dark:hover:border-slate-800 hover:bg-slate-50/70 dark:hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-sm font-semibold text-[#1E3A5F] dark:text-slate-100">
                      {chunk.heading}
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        onAskAboutChunk(
                          `Mình muốn hiểu rõ hơn mục "${chunk.heading}". Hãy đặt câu hỏi gợi mở giúp mình tự nắm bản chất nhé.`
                        )
                      }
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3D6B59] dark:text-[#7EC4A8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageSquarePlus className="w-3.5 h-3.5" />
                      <span>Hỏi Socratic</span>
                    </button>
                  </div>
                  <p className="text-[15px] leading-[1.7] text-slate-700 dark:text-slate-300 whitespace-pre-line">
                    {chunk.content}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
