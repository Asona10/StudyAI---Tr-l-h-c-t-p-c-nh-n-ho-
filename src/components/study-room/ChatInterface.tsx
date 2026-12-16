import { AlertCircle, BookMarked, Send } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { useStudyStore } from '../../store/useStudyStore';
import type { ChatMessage, StudyDocument, ToolActionRecord } from '../../types/study';
import { retrieveRelevantChunks } from '../../utils/rag';

interface ChatInterfaceProps {
  document: StudyDocument;
  draftPrompt: string;
  onClearDraftPrompt: () => void;
}

function renderFormattedText(text: string): ReactNode[] {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-2' : undefined}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={partIdx} className="font-semibold text-slate-900 dark:text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={partIdx}
                className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[#1E3A5F] dark:text-[#7EC4A8]"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={partIdx}>{part}</span>;
        })}
      </p>
    );
  });
}

const QUICK_PROMPTS = [
  { label: 'Gợi mở ý chính', prompt: 'Giải thích khái niệm trọng tâm bằng câu hỏi gợi mở giúp mình nhé.' },
  { label: 'Tạo 3 Flashcards', prompt: 'Tạo giúp mình 3 Flashcards từ phần quan trọng nhất của tài liệu này.' },
  { label: 'Đặt lịch ôn mai', prompt: 'Đặt lịch ôn tập tài liệu này 45 phút vào ngày mai.' },
];

export function ChatInterface({
  document,
  draftPrompt,
  onClearDraftPrompt,
}: ChatInterfaceProps) {
  const {
    persona,
    chatHistoryByDoc,
    appendChatMessage,
    updateLastAssistantMessage,
    setHighlightedChunks,
    addFlashcards,
    addStudyTask,
    setActiveToolTab,
  } = useStudyStore();

  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  const messages = chatHistoryByDoc[document.id] || [];

  useEffect(() => {
    if (draftPrompt) {
      setInput(draftPrompt);
      onClearDraftPrompt();
    }
  }, [draftPrompt, onClearDraftPrompt]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isStreaming]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setStreamError(null);
    setInput('');

    // Retrieve top-3 relevant RAG chunks locally in milliseconds
    const retrievedChunks = retrieveRelevantChunks(trimmed, document.chunks, 3);
    setHighlightedChunks(retrievedChunks.map((c) => c.id));

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      createdAt: new Date().toISOString(),
    };

    const assistantMsgId = `msg-ai-${Date.now() + 1}`;
    const placeholderAssistantMsg: ChatMessage = {
      id: assistantMsgId,
      role: 'assistant',
      text: '',
      createdAt: new Date().toISOString(),
      citedChunks: retrievedChunks,
      toolActions: [],
    };

    const historySnapshot = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    appendChatMessage(document.id, userMsg);
    appendChatMessage(document.id, placeholderAssistantMsg);
    setIsStreaming(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          persona,
          documentTitle: document.title,
          retrievedChunks,
          history: historySnapshot,
        }),
      });

      if (!response.ok || !response.body) {
        const errPayload = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(
          errPayload.error || 'Không thể kết nối tới gia sư AI.'
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          const dataLine = rawEvent
            .split('\n')
            .find((line) => line.startsWith('data: '));
          if (!dataLine) continue;

          const payload = JSON.parse(dataLine.slice(6)) as {
            type: 'text' | 'tool_result' | 'error' | 'done';
            delta?: string;
            tool?: string;
            data?: unknown;
            error?: string;
          };

          if (payload.type === 'text' && payload.delta) {
            updateLastAssistantMessage(document.id, assistantMsgId, (prev) => ({
              ...prev,
              text: prev.text + payload.delta,
            }));
          } else if (payload.type === 'tool_result') {
            if (payload.tool === 'createFlashcards') {
              const toolData = payload.data as {
                topic: string;
                cards: Array<{ topic: string; front: string; back: string }>;
              };
              if (toolData.cards && toolData.cards.length > 0) {
                addFlashcards(document.id, toolData.cards);
                setActiveToolTab('flashcards');
                const actionRecord: ToolActionRecord = {
                  id: `act-${Date.now()}`,
                  type: 'flashcards_created',
                  label: `Đã tự động tạo ${toolData.cards.length} Flashcards chủ đề "${toolData.topic}"`,
                  count: toolData.cards.length,
                };
                updateLastAssistantMessage(
                  document.id,
                  assistantMsgId,
                  (prev) => ({
                    ...prev,
                    toolActions: [...(prev.toolActions || []), actionRecord],
                  })
                );
              }
            } else if (payload.tool === 'addStudyDeadline') {
              const taskData = payload.data as {
                title: string;
                dueDate: string;
                durationMinutes: number;
                priority: 'low' | 'medium' | 'high';
              };
              addStudyTask({
                title: taskData.title,
                subject: document.subject,
                dueDate: taskData.dueDate,
                durationMinutes: taskData.durationMinutes,
                priority: taskData.priority,
                source: 'ai',
              });
              setActiveToolTab('plan');
              const actionRecord: ToolActionRecord = {
                id: `act-${Date.now()}`,
                type: 'deadline_added',
                label: `Đã thêm vào Kế hoạch: "${taskData.title}" (${taskData.dueDate})`,
              };
              updateLastAssistantMessage(
                document.id,
                assistantMsgId,
                (prev) => ({
                  ...prev,
                  toolActions: [...(prev.toolActions || []), actionRecord],
                })
              );
            }
          } else if (payload.type === 'error') {
            setStreamError(payload.error || 'Đã xảy ra lỗi khi phản hồi.');
            updateLastAssistantMessage(document.id, assistantMsgId, (prev) => ({
              ...prev,
              isError: true,
              text:
                prev.text ||
                'Không thể nhận phản hồi từ gia sư AI. Vui lòng kiểm tra lỗi bên dưới.',
            }));
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Lỗi kết nối với máy chủ AI.';
      setStreamError(msg);
      updateLastAssistantMessage(document.id, assistantMsgId, (prev) => ({
        ...prev,
        isError: true,
        text: prev.text || msg,
      }));
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <section
      aria-label="Gia sư Socratic AI"
      className="flex flex-col h-full bg-white dark:bg-[#131C2B] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Gia sư Socratic
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Gợi mở từng bước dựa trên ngữ cảnh tài liệu · Tự động tạo Flashcards & Lịch học
          </p>
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#1E3A5F] text-white dark:bg-[#3D6B59]'
                    : msg.isError
                      ? 'bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/60 text-red-700 dark:text-red-300'
                      : 'bg-slate-100/90 dark:bg-slate-800/75 text-slate-800 dark:text-slate-100'
                }`}
              >
                {msg.text ? (
                  renderFormattedText(msg.text)
                ) : (
                  <div className="flex items-center gap-1.5 py-1" aria-label="AI đang suy nghĩ">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-slate-300 thinking-dot" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-slate-300 thinking-dot"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-slate-500 dark:bg-slate-300 thinking-dot"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                )}
              </div>

              {/* Tool Actions executed by Gemini */}
              {msg.toolActions && msg.toolActions.length > 0 && (
                <div className="mt-2 space-y-1 max-w-[90%]">
                  {msg.toolActions.map((act) => (
                    <div
                      key={act.id}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E5949] dark:text-[#7EC4A8] bg-[#3D6B59]/10 px-3 py-1.5 rounded-lg"
                    >
                      <BookMarked className="w-3.5 h-3.5 shrink-0" />
                      <span>{act.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* RAG Citations */}
              {!isUser && msg.citedChunks && msg.citedChunks.length > 0 && (
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Nguồn RAG:</span>
                  {msg.citedChunks.map((chunk) => (
                    <button
                      key={chunk.id}
                      type="button"
                      onClick={() => {
                        setHighlightedChunks([chunk.id]);
                        globalThis.document
                          .getElementById(chunk.id)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="hover:text-[#1E3A5F] dark:hover:text-[#7EC4A8] underline underline-offset-2 cursor-pointer"
                    >
                      {chunk.heading}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div ref={scrollEndRef} />
      </div>

      {/* Error alert */}
      {streamError && (
        <div
          role="alert"
          className="mx-5 mb-2 px-3 py-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 flex items-center gap-2 text-xs text-red-700 dark:text-red-300"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="flex-1">{streamError}</span>
        </div>
      )}

      {/* Quick Prompts */}
      <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800/70 flex flex-wrap items-center gap-1.5">
        {QUICK_PROMPTS.map((q, idx) => (
          <button
            key={idx}
            type="button"
            disabled={isStreaming}
            onClick={() => void sendMessage(q.prompt)}
            className="text-xs px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            {q.label}
          </button>
        ))}
      </div>

      {/* Input Composer */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center gap-2.5"
      >
        <input
          type="text"
          aria-label="Nhập câu hỏi hoặc câu trả lời của bạn"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isStreaming}
          placeholder="Đặt câu hỏi hoặc trình bày bước suy luận của bạn..."
          className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
        />
        <button
          type="submit"
          aria-label="Gửi câu hỏi tới gia sư AI"
          disabled={isStreaming || !input.trim()}
          className="p-2.5 rounded-xl bg-[#1E3A5F] text-white hover:bg-[#162C49] dark:bg-[#3D6B59] dark:hover:bg-[#315849] disabled:opacity-40 transition-colors cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </section>
  );
}
