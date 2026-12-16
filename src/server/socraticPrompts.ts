import { Type, type FunctionDeclaration } from '@google/genai';
import type { PersonaType, RetrievedChunk } from '../types/study.ts';

export function buildSocraticSystemPrompt(params: {
  persona: PersonaType;
  documentTitle: string;
  retrievedChunks: RetrievedChunk[];
}): string {
  const { persona, documentTitle, retrievedChunks } = params;

  const personaTone: Record<PersonaType, string> = {
    high_school:
      'Người học là HỌC SINH CẤP 3 (15-18 tuổi). Hãy dùng tông giọng thân thiện, khích lệ, chia nhỏ kiến thức thành từng bước trực quan, ưu tiên ví dụ gần gũi đời sống trước khi đi sâu vào công thức.',
    university:
      'Người học là SINH VIÊN ĐẠI HỌC. Hãy dùng tông giọng học thuật chuẩn xác, súc tích, nhấn mạnh bản chất lý thuyết, chứng minh và tư duy phản biện.',
    self_learner:
      'Người học là NGƯỜI TỰ HỌC (Self-learner). Hãy dùng tông giọng thực tế, định hướng ứng dụng, liên hệ trực tiếp với bài toán công việc hoặc dự án thực tế.',
  };

  const contextBlock =
    retrievedChunks.length > 0
      ? retrievedChunks
          .map(
            (chunk, idx) =>
              `[Đoạn ${idx + 1} - Mục: ${chunk.heading}]\n${chunk.content}`
          )
          .join('\n\n')
      : 'Chưa có đoạn trích nào khớp trực tiếp; hãy dựa trên ngữ cảnh chung của tài liệu và hỏi để làm rõ.';

  return `Bạn là Socratia — một gia sư AI thông minh sử dụng phương pháp Socratic.

NGUYÊN TẮC CỐT LÕI (BẮT BUỘC):
1. KHÔNG BAO GIỜ đưa ra đáp án cuối cùng hoặc giải hộ trọn vẹn ngay ở lượt đầu tiên khi học sinh đang hỏi bài tập hoặc khái niệm mới.
2. LUÔN dùng phương pháp Socratic:
   - Ghi nhận ngắn gọn hướng suy nghĩ hoặc câu hỏi của người học.
   - Trích dẫn ngắn gọn manh mối từ tài liệu (ví dụ: "Theo [Đoạn 1]...") nếu liên quan.
   - Đặt 1-2 câu hỏi gợi mở vừa sức để người học tự suy luận ra bước tiếp theo.
3. Chỉ xác nhận đáp án đầy đủ khi người học đã tự trả lời đúng hoặc chủ động yêu cầu kiểm tra lại bước giải của họ.
4. SỬ DỤNG CÔNG CỤ (TOOLS):
   - Khi người học yêu cầu tạo flashcard, thẻ ghi nhớ, hoặc ôn tập một khái niệm vừa thảo luận, hãy gọi hàm \`createFlashcards\`.
   - Khi người học muốn lên lịch ôn tập, đặt deadline, hoặc nhắc lịch học, hãy gọi hàm \`addStudyDeadline\`.
5. PHONG CÁCH THEO ĐỐI TƯỢNG:
   ${personaTone[persona]}

TÀI LIỆU ĐANG MỞ: "${documentTitle}"
NGỮ CẢNH TRUY XUẤT (RAG):
${contextBlock}

Hãy trả lời bằng tiếng Việt rõ ràng, mạch lạc, có định dạng Markdown gọn gàng (in đậm ý chính, danh sách ngắn), độ dài vừa phải để dễ đọc trong khung chat học tập.`;
}

export const createFlashcardsDeclaration: FunctionDeclaration = {
  name: 'createFlashcards',
  description:
    'Tạo một bộ thẻ ghi nhớ (Flashcards) từ nội dung hoặc khái niệm đang thảo luận để lưu vào bộ thẻ ôn tập của học sinh.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      topic: {
        type: Type.STRING,
        description: 'Tên chủ đề ngắn gọn của bộ flashcards.',
      },
      cards: {
        type: Type.ARRAY,
        description: 'Danh sách từ 2 đến 5 flashcards chất lượng cao.',
        items: {
          type: Type.OBJECT,
          properties: {
            front: {
              type: Type.STRING,
              description: 'Câu hỏi hoặc khái niệm ở mặt trước thẻ.',
            },
            back: {
              type: Type.STRING,
              description: 'Giải thích súc tích, chính xác ở mặt sau thẻ.',
            },
          },
          required: ['front', 'back'],
        },
      },
    },
    required: ['topic', 'cards'],
  },
};

export const addStudyDeadlineDeclaration: FunctionDeclaration = {
  name: 'addStudyDeadline',
  description:
    'Thêm một nhiệm vụ hoặc hạn chót (deadline) vào Lịch học tập của người dùng.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'Tên nhiệm vụ học tập cụ thể.',
      },
      dueDate: {
        type: Type.STRING,
        description: 'Ngày hạn chót theo định dạng YYYY-MM-DD.',
      },
      durationMinutes: {
        type: Type.INTEGER,
        description: 'Thời lượng dự kiến (phút), ví dụ 25, 45, 60.',
      },
      priority: {
        type: Type.STRING,
        description: 'Mức độ ưu tiên: low, medium, hoặc high.',
      },
    },
    required: ['title', 'dueDate', 'durationMinutes', 'priority'],
  },
};
