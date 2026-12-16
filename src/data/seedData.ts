import type {
  ChatMessage,
  Flashcard,
  QuizQuestion,
  StudyDocument,
  StudySessionLog,
  StudyTask,
} from '../types/study';
import { chunkDocument } from '../utils/rag';

export const HERO_BANNER_IMAGE =
  '/src/assets/images/hero_study_sanctuary_1796364575395.jpg';
export const STUDENT_AVATAR_IMAGE =
  '/src/assets/images/avatar_student_profile_1796364575479.jpg';

const DOC_1_CONTENT = `# Giải tích 1: Đạo hàm & Ý nghĩa Hình học

## 1. Khái niệm Tốc độ Biến thiên Tức thời
Cho hàm số y = f(x) xác định trên khoảng (a, b) chứa điểm x0. Giới hạn của tỉ số giữa số gia của hàm số Δy = f(x0 + h) - f(x0) và số gia của đối số h khi h tiến dần về 0 được gọi là đạo hàm của hàm số tại điểm x0, ký hiệu là f'(x0).

Về mặt hình học, f'(x0) chính là hệ số góc của tiếp tuyến với đồ thị hàm số tại điểm M(x0, f(x0)). Nếu f'(x0) > 0, đồ thị đang đi lên theo chiều tăng của x; nếu f'(x0) < 0, đồ thị đang đi xuống.

## 2. Quy tắc Dây chuyền (Chain Rule)
Khi hàm số là một hàm hợp y = f(u) với u = g(x), tốc độ thay đổi của y theo x bằng tích của tốc độ thay đổi của y theo u nhân với tốc độ thay đổi của u theo x:
(f(g(x)))' = f'(g(x)) · g'(x).

Ví dụ kinh điển: Để đạo hàm hàm h(x) = (3x^2 + 1)^5, ta xem lớp ngoài là u^5 và lớp trong là u = 3x^2 + 1. Khi đó, đạo hàm lớp ngoài là 5u^4, nhân với đạo hàm lớp trong là 6x.

## 3. Cực trị và Điều kiện Cần
Nếu hàm số f(x) đạt cực đại hoặc cực tiểu địa phương tại x0 và có đạo hàm tại đó, thì bắt buộc f'(x0) = 0 (đây là điều kiện cần của Định lý Fermat). Tuy nhiên, điều ngược lại không luôn đúng: điểm có f'(x0) = 0 có thể là điểm uốn ngang như ở hàm f(x) = x^3 tại x = 0.`;

const DOC_2_CONTENT = `# Sinh học Tế bào: Quang hợp & Chu trình Calvin

## 1. Kiến trúc Lục lạp và Pha Sáng
Quang hợp ở thực vật bậc cao diễn ra bên trong bào quan lục lạp (Chloroplast). Pha sáng xảy ra trực tiếp trên màng thylakoid, nơi các sắc tố diệp lục (Chlorophyll a và b) hấp thụ photon ánh sáng để kích thích electron lên mức năng lượng cao.

Nước (H2O) bị quang phân ly để bù lại electron cho hệ quang hóa II (PSII), giải phóng khí oxy (O2) ra môi trường. Năng lượng dòng electron giúp bơm proton H+ qua màng thylakoid, tạo động lực tổng hợp ATP thông qua phức hệ ATP synthase, đồng thời khử NADP+ thành NADPH.

## 2. Chu trình Calvin (Pha Tối)
Khác với pha sáng, Chu trình Calvin diễn ra tại chất nền stroma của lục lạp và không trực tiếp cần photon ánh sáng, nhưng phụ thuộc chặt chẽ vào nguồn ATP và NADPH từ pha sáng cung cấp.

Chu trình gồm 3 giai đoạn chính:
1. Cố định CO2: Enzyme RuBisCO xúc tác phản ứng gắn phân tử CO2 vào đường 5 carbon RuBP (Ribulose-1,5-bisphosphate), tạo hợp chất 6C không bền tách ngay thành hai phân tử 3-PGA (3 carbon).
2. Khử 3-PGA thành G3P: Sử dụng ATP và NADPH để chuyển hóa 3-PGA thành đường 3 carbon G3P (Glyceraldehyde-3-phosphate). Cứ 6 phân tử G3P tạo thành thì có 1 phân tử thoát ra ngoài để tổng hợp Glucose.
3. Tái sinh RuBP: 5 phân tử G3P còn lại dùng năng lượng ATP để tái tạo 3 phân tử RuBP, khép kín chu trình.`;

const DOC_3_CONTENT = `# Kiến trúc Hệ thống Phân tán & RAG (Retrieval-Augmented Generation)

## 1. Tại sao LLM cần RAG?
Các Mô hình Ngôn ngữ Lớn (LLM) lưu trữ tri thức bên trong trọng số (parametric memory) tại thời điểm huấn luyện. Điều này dẫn đến ba hạn chế lớn trong ứng dụng học thuật: kiến thức bị đóng băng theo mốc thời gian, không truy cập được tài liệu riêng tư của sinh viên, và dễ phát sinh ảo giác (hallucination) khi thiếu ngữ cảnh.

RAG giải quyết bài toán này bằng cách kết hợp truy xuất thông tin (Information Retrieval) với khả năng sinh ngôn ngữ của LLM, giúp mọi câu trả lời đều neo vào bằng chứng thực tế trong tài liệu nguồn.

## 2. Đường ống Xử lý Dữ liệu 6 Bước
Một hệ thống RAG chuẩn gồm hai pha:
- Pha Indexing (Offline): Tài liệu gốc (PDF, Markdown) được làm sạch, chia nhỏ thành các đoạn ngữ nghĩa (Semantic Chunking có overlap 10-15%), chuyển đổi thành vector đặc trưng qua mô hình Embedding và lưu vào Vector Database (như Pinecone, Milvus hoặc pgvector).
- Pha Retrieval & Generation (Online): Câu hỏi người dùng được vector hóa, truy vấn Top-K đoạn văn bản tương đồng nhất bằng Cosine Similarity hoặc Hybrid Search (BM25 + Dense Vector), sau đó ghép vào System Prompt để LLM suy luận và trích dẫn chính xác.`;

export const SEED_DOCUMENTS: StudyDocument[] = [
  {
    id: 'doc-calculus',
    title: 'Giải tích 1: Đạo hàm & Quy tắc Dây chuyền',
    subject: 'Toán cao cấp',
    coverImage: '/src/assets/images/cover_calculus_notes_1796364575959.jpg',
    sourceType: 'seed',
    content: DOC_1_CONTENT,
    chunks: chunkDocument('doc-calculus', DOC_1_CONTENT),
    summary:
      'Tài liệu trình bày bản chất hình học của đạo hàm là hệ số góc tiếp tuyến, công thức đạo hàm hàm hợp (Chain Rule) và điều kiện cần của cực trị theo định lý Fermat.',
    masteryPercent: 78,
    lastStudiedAt: '2026-12-03',
    createdAt: '2026-11-28',
  },
  {
    id: 'doc-biology',
    title: 'Sinh học Tế bào: Quang hợp & Chu trình Calvin',
    subject: 'Sinh học',
    coverImage: '/src/assets/images/cover_biology_cell_1796364577296.jpg',
    sourceType: 'seed',
    content: DOC_2_CONTENT,
    chunks: chunkDocument('doc-biology', DOC_2_CONTENT),
    summary:
      'Phân tích mối liên hệ giữa pha sáng trên màng thylakoid (tạo ATP, NADPH, giải phóng O2) và 3 giai đoạn của chu trình Calvin tại stroma nhờ enzyme RuBisCO.',
    masteryPercent: 64,
    lastStudiedAt: '2026-12-02',
    createdAt: '2026-11-25',
  },
  {
    id: 'doc-rag',
    title: 'Kiến trúc Hệ thống Phân tán & Pipeline RAG',
    subject: 'Khoa học Máy tính',
    coverImage: '/src/assets/images/cover_distributed_systems_1796364577402.jpg',
    sourceType: 'seed',
    content: DOC_3_CONTENT,
    chunks: chunkDocument('doc-rag', DOC_3_CONTENT),
    summary:
      'Giải thích cách RAG khắc phục hạn chế của LLM bằng hai pha Indexing (Chunking, Embedding, Vector DB) và Online Retrieval + Generation.',
    masteryPercent: 86,
    lastStudiedAt: '2026-12-03',
    createdAt: '2026-11-20',
  },
];

export const SEED_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    documentId: 'doc-calculus',
    topic: 'Đạo hàm & Tiếp tuyến',
    front: "Ý nghĩa hình học của f'(x0) trên đồ thị hàm số là gì?",
    back: 'Là hệ số góc của đường thẳng tiếp tuyến với đồ thị hàm số tại điểm M(x0, f(x0)).',
    mastery: 88,
    nextIntervalDays: 5,
    lastReviewedAt: '2026-12-02',
  },
  {
    id: 'fc-2',
    documentId: 'doc-calculus',
    topic: 'Quy tắc Dây chuyền',
    front: 'Công thức tổng quát của đạo hàm hàm hợp y = f(g(x))?',
    back: "(f(g(x)))' = f'(g(x)) · g'(x) — lấy đạo hàm lớp ngoài tại g(x) nhân đạo hàm lớp trong.",
    mastery: 65,
    nextIntervalDays: 2,
    lastReviewedAt: '2026-12-01',
  },
  {
    id: 'fc-3',
    documentId: 'doc-biology',
    topic: 'Chu trình Calvin',
    front: 'Enzyme nào xúc tác bước cố định CO2 đầu tiên vào RuBP?',
    back: 'Enzyme RuBisCO tại chất nền stroma của lục lạp.',
    mastery: 82,
    nextIntervalDays: 4,
    lastReviewedAt: '2026-12-02',
  },
  {
    id: 'fc-4',
    documentId: 'doc-rag',
    topic: 'RAG Architecture',
    front: 'Tại sao cần có overlap (phần chồng lấp) khi chia nhỏ tài liệu (Chunking)?',
    back: 'Để tránh cắt đứt mạch ngữ nghĩa ở ranh giới giữa hai đoạn, đảm bảo câu hỏi liên đoạn vẫn được truy xuất đủ ý.',
    mastery: 92,
    nextIntervalDays: 7,
    lastReviewedAt: '2026-12-03',
  },
];

export const SEED_QUIZZES: Record<string, QuizQuestion[]> = {
  'doc-calculus': [
    {
      id: 'q-calc-1',
      question:
        'Nếu một hàm số khả vi có f\'(x0) = 0, kết luận nào sau đây là chính xác nhất?',
      options: [
        'x0 chắc chắn là điểm cực đại hoặc cực tiểu địa phương.',
        'Tiếp tuyến tại x0 nằm ngang, nhưng cần xét dấu f\'(x) để biết có cực trị hay không.',
        'Hàm số không liên tục tại x0.',
        'Đồ thị luôn đi lên qua điểm x0.',
      ],
      correctIndex: 1,
      explanation:
        "f'(x0) = 0 chỉ là điều kiện cần (Định lý Fermat). Ví dụ hàm y = x^3 có y'(0) = 0 nhưng tại x = 0 là điểm uốn chứ không phải cực trị.",
    },
    {
      id: 'q-calc-2',
      question:
        'Khi áp dụng quy tắc dây chuyền cho h(x) = sin(2x^2), thành phần g\'(x) đóng vai trò lớp trong là gì?',
      options: ['cos(2x^2)', '2x^2', '4x', '2x'],
      correctIndex: 2,
      explanation:
        'Hàm lớp trong là u = g(x) = 2x^2, do đó g\'(x) = 4x. Đạo hàm đầy đủ là 4x · cos(2x^2).',
    },
  ],
  'doc-biology': [
    {
      id: 'q-bio-1',
      question:
        'Sản phẩm nào của pha sáng được chuyển trực tiếp vào Chu trình Calvin để khử 3-PGA?',
      options: ['O2 và H2O', 'ATP và NADPH', 'Glucose và RuBP', 'CO2 và Chlorophyll'],
      correctIndex: 1,
      explanation:
        'Pha sáng tạo ATP và NADPH tại màng thylakoid để cung cấp năng lượng và lực khử cho pha tối (Chu trình Calvin) tại stroma.',
    },
  ],
  'doc-rag': [
    {
      id: 'q-rag-1',
      question:
        'Kết hợp BM25 và Dense Vector trong pha truy xuất được gọi là gì và giải quyết vấn đề nào?',
      options: [
        'Fine-tuning — cập nhật lại trọng số LLM.',
        'Hybrid Search — kết hợp khớp từ khóa chính xác với hiểu ngữ nghĩa.',
        'Zero-shot Prompting — bỏ qua bước chunking.',
        'Quantization — nén dung lượng mô hình.',
      ],
      correctIndex: 1,
      explanation:
        'Hybrid Search kết hợp thế mạnh bắt từ khóa/thuật ngữ chuyên ngành của BM25 và hiểu ngữ cảnh đồng nghĩa của Dense Embedding.',
    },
  ],
};

export const SEED_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    title: 'Luyện 10 bài tập Đạo hàm hàm hợp (Chain Rule)',
    subject: 'Toán cao cấp',
    dueDate: '2026-12-05',
    durationMinutes: 45,
    priority: 'high',
    completed: false,
    source: 'user',
  },
  {
    id: 'task-2',
    title: 'Ôn lại 3 giai đoạn Chu trình Calvin bằng Flashcards',
    subject: 'Sinh học',
    dueDate: '2026-12-06',
    durationMinutes: 25,
    priority: 'medium',
    completed: false,
    source: 'user',
  },
  {
    id: 'task-3',
    title: 'Đọc lại phần Hybrid Search trong Pipeline RAG',
    subject: 'Khoa học Máy tính',
    dueDate: '2026-12-04',
    durationMinutes: 30,
    priority: 'low',
    completed: true,
    source: 'user',
  },
];

export const SEED_CHAT_HISTORY: Record<string, ChatMessage[]> = {
  'doc-calculus': [
    {
      id: 'msg-seed-1',
      role: 'assistant',
      text: 'Chào bạn! Mình là gia sư Socratic của bạn cho tài liệu **Giải tích 1**. Thay vì giải sẵn, mình sẽ cùng bạn tự khám phá từng bước nhé.\n\nBạn đang băn khoăn phần nào: **ý nghĩa tiếp tuyến của đạo hàm**, **quy tắc dây chuyền (Chain Rule)**, hay **điều kiện cực trị**?',
      createdAt: '2026-12-03T09:00:00Z',
    },
  ],
  'doc-biology': [
    {
      id: 'msg-seed-2',
      role: 'assistant',
      text: 'Chào bạn! Chúng ta đang mở tài liệu **Quang hợp & Chu trình Calvin**. Để bắt đầu, bạn thử nhớ xem pha sáng tạo ra hai phân tử năng lượng nào để nuôi pha tối nhé?',
      createdAt: '2026-12-02T14:00:00Z',
    },
  ],
  'doc-rag': [
    {
      id: 'msg-seed-3',
      role: 'assistant',
      text: 'Chào bạn! Tài liệu **Pipeline RAG** đã sẵn sàng. Bạn muốn thảo luận sâu hơn về chiến lược **Semantic Chunking**, **Hybrid Search**, hay cách ngăn LLM ảo giác?',
      createdAt: '2026-12-03T10:30:00Z',
    },
  ],
};

export const SEED_SESSIONS: StudySessionLog[] = [
  { id: 's1', date: '2026-11-28', subject: 'Toán cao cấp', minutes: 50, focusScore: 86 },
  { id: 's2', date: '2026-11-29', subject: 'Sinh học', minutes: 45, focusScore: 82 },
  { id: 's3', date: '2026-11-30', subject: 'Khoa học Máy tính', minutes: 75, focusScore: 91 },
  { id: 's4', date: '2026-12-01', subject: 'Toán cao cấp', minutes: 60, focusScore: 89 },
  { id: 's5', date: '2026-12-02', subject: 'Sinh học', minutes: 55, focusScore: 87 },
  { id: 's6', date: '2026-12-03', subject: 'Toán cao cấp', minutes: 80, focusScore: 94 },
];
