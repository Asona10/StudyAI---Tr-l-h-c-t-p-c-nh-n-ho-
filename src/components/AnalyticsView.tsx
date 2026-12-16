import { useStudyStore } from '../store/useStudyStore';
import { computeAnalyticsSummary } from '../utils/studyMath';

export function AnalyticsView() {
  const { sessions, flashcards, tasks, documents, completedPomodoros } =
    useStudyStore();

  const summary = computeAnalyticsSummary(sessions, flashcards, tasks, documents);
  const avgFocus =
    sessions.length > 0
      ? Math.round(
          sessions.reduce((sum, s) => sum + s.focusScore, 0) / sessions.length
        )
      : 0;

  const maxMinutes = Math.max(90, ...sessions.map((s) => s.minutes));

  const masteryLabel = (pct: number) => {
    if (pct >= 80) return 'Vững vàng';
    if (pct >= 60) return 'Đang tiến bộ';
    return 'Cần ôn thêm';
  };

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Phân tích tiến độ học tập
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Theo dõi thời gian tập trung, độ bền trí nhớ Flashcards và mức độ nắm vững từng môn học.
        </p>
      </div>

      {/* KPI Row */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Tổng thời gian học
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.totalHoursLabel} giờ
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Chỉ số tập trung trung bình
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {avgFocus}%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Phiên Pomodoro hoàn tất
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {completedPomodoros} phiên
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-5">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Thẻ Flashcards đạt chuẩn (≥80%)
          </p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums">
            {summary.masteredCardsCount} / {summary.totalCardsCount}
          </p>
        </div>
      </section>

      {/* Chart + Subject Mastery Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Thời lượng học theo ngày (phút)
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {sessions.length} phiên gần nhất
            </span>
          </div>

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 600 220"
              role="img"
              aria-label="Biểu đồ cột thời lượng học tập theo ngày"
              className="w-full h-56"
            >
              {[0, 30, 60, 90].map((tick) => {
                const y = 180 - (tick / maxMinutes) * 140;
                return (
                  <g key={tick}>
                    <line
                      x1="40"
                      y1={y}
                      x2="580"
                      y2={y}
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="32"
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-mono"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {sessions.slice(-7).map((sess, idx, arr) => {
                const slotWidth = 520 / Math.max(arr.length, 1);
                const barWidth = Math.min(44, slotWidth * 0.55);
                const x = 52 + idx * slotWidth + (slotWidth - barWidth) / 2;
                const barHeight = (sess.minutes / maxMinutes) * 140;
                const y = 180 - barHeight;
                return (
                  <g key={sess.id}>
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={barHeight}
                      rx="6"
                      className="fill-[#1E3A5F] dark:fill-[#3D6B59]"
                    />
                    <text
                      x={x + barWidth / 2}
                      y={y - 6}
                      textAnchor="middle"
                      className="fill-slate-700 dark:fill-slate-300 text-[11px] font-mono"
                    >
                      {sess.minutes}p
                    </text>
                    <text
                      x={x + barWidth / 2}
                      y="200"
                      textAnchor="middle"
                      className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                    >
                      {sess.date.slice(5)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] p-6 space-y-5">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Mức độ nắm vững theo tài liệu
          </h2>
          <div className="space-y-4">
            {documents.map((doc) => (
              <div key={doc.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                    {doc.title}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
                    {doc.masteryPercent}% · {masteryLabel(doc.masteryPercent)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#3D6B59] dark:bg-[#6BA38E]"
                    style={{ width: `${doc.masteryPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session History Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#131C2B] overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/80 dark:border-slate-800/80">
          <h2 className="font-display text-base font-semibold text-slate-900 dark:text-white">
            Nhật ký các phiên học gần đây
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-900/50 text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-6 font-medium">Ngày học</th>
                <th className="py-3 px-6 font-medium">Môn học</th>
                <th className="py-3 px-6 font-medium text-right">Thời lượng</th>
                <th className="py-3 px-6 font-medium text-right">Điểm tập trung</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {sessions
                .slice()
                .reverse()
                .map((s) => (
                  <tr
                    key={s.id}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30"
                  >
                    <td className="py-3 px-6 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                      {s.date}
                    </td>
                    <td className="py-3 px-6 font-medium text-slate-900 dark:text-slate-100">
                      {s.subject}
                    </td>
                    <td className="py-3 px-6 text-right font-mono text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                      {s.minutes} phút
                    </td>
                    <td className="py-3 px-6 text-right font-mono text-xs text-[#2E5949] dark:text-[#7EC4A8] tabular-nums">
                      {s.focusScore}%
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
