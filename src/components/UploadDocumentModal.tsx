import { FileText, Upload, X } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useStudyStore } from '../store/useStudyStore';
import { validateDocumentUpload } from '../utils/rag';

interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploaded?: () => void;
}

export function UploadDocumentModal({
  isOpen,
  onClose,
  onUploaded,
}: UploadDocumentModalProps) {
  const addDocument = useStudyStore((s) => s.addDocument);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [sourceType, setSourceType] = useState<'text' | 'markdown' | 'pdf'>('text');
  const [error, setError] = useState<string | null>(null);
  const [isParsingPdf, setIsParsingPdf] = useState(false);

  if (!isOpen) return null;

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const lower = file.name.toLowerCase();
    const isPdf = lower.endsWith('.pdf') || file.type === 'application/pdf';
    const isMarkdown = lower.endsWith('.md') || lower.endsWith('.markdown');

    if (isPdf) {
      const check = validateDocumentUpload({
        fileName: file.name,
        sizeBytes: file.size,
        isPdf: true,
      });
      if (!check.valid) {
        setError(check.error || 'Tệp PDF không hợp lệ.');
        return;
      }

      setIsParsingPdf(true);
      try {
        const buffer = await file.arrayBuffer();
        const bytes = new Uint8Array(buffer);
        let binary = '';
        for (let i = 0; i < bytes.byteLength; i += 1) {
          binary += String.fromCharCode(bytes[i]);
        }
        const base64Data = btoa(binary);

        const res = await fetch('/api/documents/parse-pdf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fileName: file.name, base64Data }),
        });
        const data = (await res.json()) as { text?: string; error?: string };
        if (!res.ok || !data.text) {
          setError(
            data.error ||
              'Không thể trích xuất nội dung từ PDF. Bạn có thể dán văn bản trực tiếp bên dưới.'
          );
        } else {
          setTitle(file.name.replace(/\.[^.]+$/, ''));
          setContent(data.text);
          setSourceType('pdf');
        }
      } catch {
        setError('Lỗi kết nối khi xử lý tệp PDF. Vui lòng thử lại.');
      } finally {
        setIsParsingPdf(false);
      }
      return;
    }

    const text = await file.text();
    const check = validateDocumentUpload({
      fileName: file.name,
      sizeBytes: file.size,
      isPdf: false,
      textContent: text,
    });
    if (!check.valid) {
      setError(check.error || 'Tệp văn bản không hợp lệ.');
      return;
    }

    setTitle(file.name.replace(/\.[^.]+$/, ''));
    setContent(text);
    setSourceType(isMarkdown ? 'markdown' : 'text');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const check = validateDocumentUpload({
      fileName: title || 'Tài liệu',
      sizeBytes: new Blob([content]).size,
      isPdf: false,
      textContent: content,
    });
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề tài liệu.');
      return;
    }
    if (!check.valid) {
      setError(check.error || 'Nội dung tài liệu không hợp lệ.');
      return;
    }

    addDocument({
      title,
      subject: subject || 'Tự học',
      content,
      sourceType,
    });

    setTitle('');
    setSubject('');
    setContent('');
    onClose();
    onUploaded?.();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm"
    >
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#131C2B] border border-slate-200 dark:border-slate-800 shadow-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="upload-modal-title"
              className="font-display text-lg font-semibold text-slate-900 dark:text-white"
            >
              Tải lên tài liệu học tập
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Hỗ trợ tệp .txt, .md (tối đa 512 KB), .pdf (tối đa 5 MB) hoặc dán ghi chú trực tiếp.
            </p>
          </div>
          <button
            type="button"
            aria-label="Đóng hộp thoại tải tài liệu"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 hover:border-[#3D6B59] transition-colors cursor-pointer">
            <Upload className="w-5 h-5 text-[#3D6B59] dark:text-[#6BA38E]" />
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {isParsingPdf
                ? 'Đang trích xuất nội dung PDF...'
                : 'Chọn tệp PDF, Markdown hoặc Văn bản từ máy'}
            </span>
            <input
              type="file"
              accept=".txt,.md,.markdown,.pdf,application/pdf,text/plain,text/markdown"
              onChange={handleFileChange}
              disabled={isParsingPdf}
              className="sr-only"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="doc-title-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Tiêu đề tài liệu
              </label>
              <input
                id="doc-title-input"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Kinh tế Vi mô Chương 3"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
              />
            </div>

            <div>
              <label
                htmlFor="doc-subject-input"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Môn học / Lĩnh vực
              </label>
              <input
                id="doc-subject-input"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="VD: Kinh tế học"
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="doc-content-input"
              className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1"
            >
              Nội dung bài học (tự động chia đoạn RAG khi lưu)
            </label>
            <textarea
              id="doc-content-input"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Dán nội dung giáo trình, ghi chú bài giảng hoặc tóm tắt chương học..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#3D6B59]"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 rounded-lg px-3 py-2"
            >
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Hủy
            </button>
            <button
              type="submit"
              disabled={isParsingPdf}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#1E3A5F] text-white hover:bg-[#162C49] dark:bg-[#3D6B59] dark:hover:bg-[#315849] disabled:opacity-50 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Lưu & Mở phòng học
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
