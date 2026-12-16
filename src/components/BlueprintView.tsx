import { useState } from 'react';

type StageTab = 'prd' | 'design' | 'architecture' | 'ai' | 'qa';

const STAGES: Array<{ id: StageTab; label: string }> = [
  { id: 'prd', label: '1. PRD & Personas' },
  { id: 'design', label: '2. UI/UX System' },
  { id: 'architecture', label: '3. Kiến trúc & DB' },
  { id: 'ai', label: '4. Socratic AI & RAG' },
  { id: 'qa', label: '5. QA & DevOps' },
];

export function BlueprintView() {
  const [activeTab, setActiveTab] = useState<StageTab>('prd');

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Tài liệu Kiến trúc & Đặc tả Hệ thống Socratia
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Tổng hợp chuẩn hóa 5 giai đoạn từ tầm nhìn sản phẩm (PRD), hệ thống thiết kế UI/UX, kiến trúc RAG & Schema đến quy trình QA/CI-CD.
        </p>
      </div>

      {/* Stage Switcher */}
      <div
        role="tablist"
        aria-label="Các giai đoạn thiết kế hệ thống"
        className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 overflow-x-auto"
      >
        {STAGES.map((stage) => (
          <button
            key={stage.id}
            role="tab"
            aria-selected={activeTab === stage.id}
            type="button"
            onClick={() => setActiveTab(stage.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === stage.id
                ? 'bg-white dark:bg-[#131C2B] text-[#1E3A5F] dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {stage.label}
          </button>
        ))}
      </div>

      {/* STAGE 1: PRD */}
      {activeTab === 'prd' && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              01. Chân dung Người dùng (User Personas)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="py-3 pr-4 font-semibold">Nhóm đối tượng</th>
                    <th className="py-3 px-4 font-semibold">Nỗi đau (Pain Points)</th>
                    <th className="py-3 pl-4 font-semibold">Mong muốn cốt lõi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                      Học sinh Cấp 3 (15–18 tuổi)
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      Ngợp trước khối lượng kiến thức thi tốt nghiệp, hay học vẹt công thức và dễ mất tập trung khi tự học.
                    </td>
                    <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                      Gia sư gợi mở từng bước dễ hiểu, ví dụ trực quan, có Pomodoro và Flashcards ôn nhanh.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                      Sinh viên Đại học (18–23 tuổi)
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      Giáo trình dài hàng trăm trang (PDF/Slide), khó tra cứu nhanh và dễ bị LLM thông thường trả lời sai nguồn.
                    </td>
                    <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                      Chat RAG bám sát tài liệu gốc, trích dẫn chính xác đoạn văn, tóm tắt nhanh và tạo Quiz kiểm tra.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                      Người tự học (Self-learner)
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      Thiếu lộ trình học rõ ràng, quỹ thời gian rảnh rời rạc, khó duy trì kỷ luật dài hạn.
                    </td>
                    <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                      Trợ lý lập kế hoạch học tập linh hoạt, theo dõi tiến độ định lượng và liên hệ ứng dụng thực tế.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                02. Phân cấp Tính năng (MoSCoW)
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li>
                  <strong className="text-slate-900 dark:text-white">Must-have:</strong> Quản lý thư viện tài liệu (PDF/Markdown/Text), Chat RAG theo phương pháp Socratic, Tóm tắt bài học có cấu trúc, Lập kế hoạch & Deadline học tập.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Should-have:</strong> Tạo Flashcards tự động kèm thuật toán lặp lại ngắt quãng (SM-2), Đồng hồ Pomodoro tích hợp Focus Mode, Quiz trắc nghiệm kiểm tra hiểu sâu.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Could-have:</strong> AI Mentor cá nhân hóa theo mô hình VAK (Visual/Auditory/Kinesthetic), Phòng học nhóm thời gian thực.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                03. Chỉ số Thành công (KPIs)
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 tabular-nums">
                <li>
                  <strong className="text-slate-900 dark:text-white">Retention D30:</strong> Tỷ lệ học viên quay lại phòng học AI sau 30 ngày ≥ 45%.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Active Recall Completion:</strong> Tỷ lệ hoàn thành bộ Flashcards/Quiz sau mỗi phiên học ≥ 65%.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">RAG Groundedness:</strong> Độ chính xác trích dẫn nguồn tài liệu ≥ 92% (giảm tối đa ảo giác).
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 2: UI/UX DESIGN SYSTEM */}
      {activeTab === 'design' && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Bảng màu Tập trung & Thư giãn (60-30-10)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { name: 'Canvas Sáng', hex: '#F7F8FA', role: 'Nền chính chống chói' },
                { name: 'Slate Sâu', hex: '#0B111B', role: 'Nền tối Focus ban đêm' },
                { name: 'Deep Blue', hex: '#1E3A5F', role: 'Màu nhận diện học thuật' },
                { name: 'Sage Green', hex: '#3D6B59', role: 'Điểm nhấn tập trung' },
                { name: 'Ink Slate', hex: '#0F172A', role: 'Chữ đọc tương phản AA' },
              ].map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <div
                    className="h-16 w-full"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <div className="p-3 space-y-0.5">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {swatch.name}
                    </p>
                    <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {swatch.hex}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {swatch.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Typography & Focus Mode
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Sử dụng cặp phông <strong>Plus Jakarta Sans</strong> (tiêu đề sắc nét) + <strong>DM Sans</strong> (nội dung dài 15px, line-height 1.7 giảm mỏi mắt) + <strong>JetBrains Mono</strong> (số liệu tabular-nums và công thức). Khi bật <strong>Focus Mode</strong>, thanh điều hướng, Sidebar thư viện và bảng công cụ bên phải được ẩn đi, chỉ giữ lại Trình đọc tài liệu, Gia sư Socratic và dải Pomodoro tối giản.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Kiến trúc 3 Màn hình Chính
              </h2>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>
                  <strong className="text-slate-900 dark:text-white">Home / Dashboard:</strong> Bento Grid cân đối với Banner tiếp tục phiên học, đồng hồ Pomodoro, chỉ số KPI và thư viện tài liệu.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">AI Study Room:</strong> Bố cục 3 cột cộng Glassmorphism Sidebar, cho phép đối thoại song song với tài liệu đang mở.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Learning Analytics:</strong> Biểu đồ thời lượng học SVG, thanh tiến độ nắm vững từng tài liệu và nhật ký phiên học.
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 3: ARCHITECTURE & DATABASE */}
      {activeTab === 'architecture' && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              Pipeline Xử lý RAG 6 Bước
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
              {[
                { step: '01. Document', desc: 'PDF / Markdown / Text' },
                { step: '02. Chunking', desc: 'Tách đoạn 650 ký tự + Overlap' },
                { step: '03. Indexing', desc: 'Chuẩn hóa dấu & Từ khóa' },
                { step: '04. Retrieval', desc: 'Top-K đoạn khớp nhất' },
                { step: '05. Grounding', desc: 'Nhúng vào System Prompt' },
                { step: '06. Generation', desc: 'Gemini 4 Stream + Tools' },
              ].map((node) => (
                <div
                  key={node.step}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3 space-y-1"
                >
                  <p className="font-display text-xs font-bold text-[#1E3A5F] dark:text-[#7EC4A8]">
                    {node.step}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    {node.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Lược đồ Dữ liệu (Core Schema)
              </h2>
              <ul className="space-y-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                <li><strong>User</strong>(id, email, persona, theme_pref, created_at)</li>
                <li><strong>Document</strong>(id, user_id, title, subject, content, chunks_json)</li>
                <li><strong>ChatSession</strong>(id, doc_id, messages_json, cited_chunk_ids)</li>
                <li><strong>Flashcard</strong>(id, doc_id, topic, front, back, mastery, interval_days)</li>
                <li><strong>StudyPlan</strong>(id, user_id, title, due_date, duration_min, priority)</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-3">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                API Endpoints Đang Hoạt Động
              </h2>
              <ul className="space-y-2 font-mono text-xs text-slate-700 dark:text-slate-300">
                <li><strong>POST /api/ai/chat</strong> — SSE Streaming Socratic Tutor + Tool Calling</li>
                <li><strong>POST /api/ai/generate-study-aid</strong> — Sinh Summary / Flashcards / Quiz JSON</li>
                <li><strong>POST /api/documents/parse-pdf</strong> — Trích xuất Markdown từ tệp PDF</li>
                <li><strong>GET /api/health</strong> — Kiểm tra trạng thái máy chủ</li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* STAGE 4: SOCRATIC AI & TOOL USE */}
      {activeTab === 'ai' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Logic Điều phối Gia sư Socratic & Function Calling
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Hệ thống sử dụng <strong>Master System Prompt</strong> phía máy chủ kết hợp hai công cụ Function Calling của Gemini: <code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">createFlashcards</code> và <code className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">addStudyDeadline</code>. Khi học sinh yêu cầu tạo thẻ ghi nhớ hoặc đặt lịch ôn tập ngay trong đoạn chat, AI tự động gọi hàm tương ứng và đồng bộ trực tiếp vào Zustand Store.
          </p>
          <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed">
{`Nguyên tắc Socratic bắt buộc:
1. Không đưa ra lời giải hoàn chỉnh ngay ở lượt đầu tiên.
2. Ghi nhận hướng suy nghĩ hiện tại của người học + trích dẫn [Đoạn X] từ RAG.
3. Đặt 1–2 câu hỏi gợi mở vừa sức theo cấp độ (Học sinh / Sinh viên / Người tự học).
4. Tự động kích hoạt createFlashcards hoặc addStudyDeadline khi có ý định ôn tập.`}
          </pre>
        </section>
      )}

      {/* STAGE 5: QA & DEVOPS */}
      {activeTab === 'qa' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Ma trận Kiểm thử (Test Cases) & Tối ưu Hiệu năng
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="py-3 pr-4 font-semibold">Kịch bản kiểm thử</th>
                  <th className="py-3 px-4 font-semibold">Loại</th>
                  <th className="py-3 pl-4 font-semibold">Kết quả kỳ vọng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                    Tải lên tệp PDF vượt quá 5 MB hoặc tệp rỗng
                  </td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">Edge Case</td>
                  <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                    Từ chối ngay tại bước validate trước khi gửi lên máy chủ, hiển thị thông báo rõ ràng.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                    Truy vấn RAG không dấu tiếng Việt ("chu trinh calvin")
                  </td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">Happy Path</td>
                  <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                    Chuẩn hóa Unicode NFD khớp chính xác đoạn mục Chu trình Calvin và tô sáng trên trình đọc.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-slate-900 dark:text-white">
                    Streaming SSE & Lỗi mạng khi gọi Gemini API
                  </td>
                  <td className="py-3 px-4 text-slate-500 dark:text-slate-400">Resilience</td>
                  <td className="py-3 pl-4 text-slate-600 dark:text-slate-300">
                    Hiển thị từng chunk chữ mượt mà; nếu mất kết nối hoặc thiếu key, trả lỗi rõ ràng không che giấu.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </main>
  );
}
