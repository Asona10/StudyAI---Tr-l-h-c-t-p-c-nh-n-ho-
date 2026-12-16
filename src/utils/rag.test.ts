import test from 'node:test';
import assert from 'node:assert/strict';
import {
  chunkDocument,
  normalizeVietnamese,
  retrieveRelevantChunks,
  validateDocumentUpload,
} from './rag';
import { calculateNextReview, computeAnalyticsSummary, formatTimer } from './studyMath';

test('normalizeVietnamese strips diacritics accurately', () => {
  assert.equal(normalizeVietnamese('Đạo hàm và Tích phân'), 'dao ham va tich phan');
  assert.equal(normalizeVietnamese('Chu trình Calvin'), 'chu trinh calvin');
});

test('chunkDocument splits markdown headings into multiple indexed chunks', () => {
  const sample = `
# Chương 1: Giới hạn và Đạo hàm
Đạo hàm biểu diễn tốc độ biến thiên tức thời của hàm số tại một điểm.

# Chương 2: Quy tắc dây chuyền
Khi tính đạo hàm hàm hợp f(g(x)), ta nhân đạo hàm lớp ngoài với đạo hàm lớp trong.
`;
  const chunks = chunkDocument('doc-1', sample, 300, 40);
  assert.equal(chunks.length, 2);
  assert.equal(chunks[0].heading, 'Chương 1: Giới hạn và Đạo hàm');
  assert.equal(chunks[1].heading, 'Chương 2: Quy tắc dây chuyền');
});

test('retrieveRelevantChunks ranks matching section highest regardless of accents', () => {
  const chunks = chunkDocument(
    'bio',
    `
# Pha sáng Quang hợp
Diễn ra tại màng thylakoid, sử dụng năng lượng ánh sáng để tách nước và tạo ATP, NADPH.

# Chu trình Calvin
Diễn ra tại chất nền stroma của lục lạp, cố định CO2 nhờ enzyme RuBisCO để tổng hợp glucose.
`,
    400,
    50
  );

  const hits = retrieveRelevantChunks('enzyme rubisco co dinh co2 o dau', chunks, 2);
  assert.ok(hits.length >= 1);
  assert.equal(hits[0].heading, 'Chu trình Calvin');
  assert.ok(hits[0].score > 0);
});

test('validateDocumentUpload catches oversized PDFs and empty text documents', () => {
  const tooBig = validateDocumentUpload({
    fileName: 'textbook.pdf',
    sizeBytes: 6 * 1024 * 1024,
    isPdf: true,
  });
  assert.equal(tooBig.valid, false);

  const tooShort = validateDocumentUpload({
    fileName: 'notes.txt',
    sizeBytes: 10,
    isPdf: false,
    textContent: 'Hello',
  });
  assert.equal(tooShort.valid, false);

  const valid = validateDocumentUpload({
    fileName: 'calculus.md',
    sizeBytes: 1200,
    isPdf: false,
    textContent: 'Đạo hàm của hàm số y = x^2 là y\' = 2x theo quy tắc lũy thừa.',
  });
  assert.equal(valid.valid, true);
});

test('formatTimer renders MM:SS cleanly', () => {
  assert.equal(formatTimer(1500), '25:00');
  assert.equal(formatTimer(65), '01:05');
  assert.equal(formatTimer(-5), '00:00');
});

test('calculateNextReview adjusts mastery and interval per SM-2 rating', () => {
  const easy = calculateNextReview(50, 2, 'easy');
  assert.equal(easy.mastery, 80);
  assert.equal(easy.nextIntervalDays, 5);

  const again = calculateNextReview(50, 4, 'again');
  assert.equal(again.mastery, 25);
  assert.equal(again.nextIntervalDays, 1);
});

test('computeAnalyticsSummary aggregates hours and mastery accurately', () => {
  const summary = computeAnalyticsSummary(
    [
      { id: '1', date: '2026-12-01', subject: 'Toán', minutes: 90, focusScore: 92 },
      { id: '2', date: '2026-12-02', subject: 'Sinh', minutes: 60, focusScore: 88 },
    ],
    [
      { id: 'f1', documentId: 'd1', topic: 'A', front: 'Q', back: 'A', mastery: 90, nextIntervalDays: 4 },
      { id: 'f2', documentId: 'd1', topic: 'B', front: 'Q2', back: 'A2', mastery: 40, nextIntervalDays: 1 },
    ],
    [
      { id: 't1', title: 'Ôn tập', subject: 'Toán', dueDate: '2026-12-05', durationMinutes: 30, priority: 'high', completed: true, source: 'user' },
    ],
    [
      {
        id: 'd1',
        title: 'Doc 1',
        subject: 'Toán',
        sourceType: 'seed',
        content: 'Content',
        chunks: [],
        masteryPercent: 72,
        lastStudiedAt: '2026-12-03',
        createdAt: '2026-12-01',
      },
    ]
  );

  assert.equal(summary.totalMinutes, 150);
  assert.equal(summary.totalHoursLabel, '2.5');
  assert.equal(summary.masteredCardsCount, 1);
  assert.equal(summary.completedTasksCount, 1);
  assert.equal(summary.averageMastery, 72);
});
