import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type, type Content, type Part } from '@google/genai';
import {
  addStudyDeadlineDeclaration,
  buildSocraticSystemPrompt,
  createFlashcardsDeclaration,
} from './src/server/socraticPrompts.ts';
import type { PersonaType, RetrievedChunk } from './src/types/study.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const MODEL_ID = 'gemini-4-hydrogen';

function createGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY chưa được cấu hình trong Settings > Secrets của AI Studio.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY')) {
    return { status: 400, message: raw };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message:
        'API key không hợp lệ hoặc bị từ chối quyền. Vui lòng kiểm tra lại trong Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'Đã chạm giới hạn lượt gọi API tạm thời. Vui lòng thử lại sau ít giây.',
    };
  }
  return {
    status: 500,
    message: `Lỗi kết nối AI: ${raw}`,
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, model: MODEL_ID });
  });

  // Streaming Socratic Chat with RAG context & Function Calling
  app.post('/api/ai/chat', async (req: Request, res: Response) => {
    const {
      message,
      persona = 'university',
      documentTitle = 'Tài liệu học tập',
      retrievedChunks = [],
      history = [],
    } = req.body as {
      message?: string;
      persona?: PersonaType;
      documentTitle?: string;
      retrievedChunks?: RetrievedChunk[];
      history?: Array<{ role: 'user' | 'assistant'; text: string }>;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Nội dung câu hỏi không được để trống.' });
      return;
    }

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      const ai = createGeminiClient();
      const systemInstruction = buildSocraticSystemPrompt({
        persona:
          persona === 'high_school' || persona === 'self_learner'
            ? persona
            : 'university',
        documentTitle: String(documentTitle).slice(0, 200),
        retrievedChunks: Array.isArray(retrievedChunks)
          ? retrievedChunks.slice(0, 5)
          : [],
      });

      const formattedHistory: Content[] = Array.isArray(history)
        ? history.slice(-10).map((item) => ({
            role: item.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(item.text || '').slice(0, 4000) }],
          }))
        : [];

      const chat = ai.chats.create({
        model: MODEL_ID,
        history: formattedHistory,
        config: {
          systemInstruction,
          tools: [
            {
              functionDeclarations: [
                createFlashcardsDeclaration,
                addStudyDeadlineDeclaration,
              ],
            },
          ],
        },
      });

      const stream1 = await chat.sendMessageStream({
        message: message.trim().slice(0, 4000),
      });

      const pendingCalls: Array<{
        id?: string;
        name?: string;
        args?: Record<string, unknown>;
      }> = [];

      for await (const chunk of stream1) {
        if (chunk.text) {
          sendEvent({ type: 'text', delta: chunk.text });
        }
        if (chunk.functionCalls && chunk.functionCalls.length > 0) {
          for (const fc of chunk.functionCalls) {
            pendingCalls.push({
              id: fc.id,
              name: fc.name,
              args: (fc.args as Record<string, unknown>) || {},
            });
          }
        }
      }

      if (pendingCalls.length > 0) {
        const responseParts: Part[] = [];

        for (const call of pendingCalls) {
          if (call.name === 'createFlashcards') {
            const topic = String(call.args?.topic || documentTitle);
            const rawCards = Array.isArray(call.args?.cards)
              ? call.args.cards
              : [];
            const sanitizedCards = rawCards
              .filter(
                (c): c is { front: string; back: string } =>
                  Boolean(c && typeof c === 'object' && 'front' in c && 'back' in c)
              )
              .slice(0, 6)
              .map((c) => ({
                topic,
                front: String(c.front),
                back: String(c.back),
              }));

            sendEvent({
              type: 'tool_result',
              tool: 'createFlashcards',
              data: { topic, cards: sanitizedCards },
            });

            responseParts.push({
              functionResponse: {
                id: call.id,
                name: 'createFlashcards',
                response: {
                  status: 'success',
                  createdCount: sanitizedCards.length,
                  topic,
                },
              },
            });
          } else if (call.name === 'addStudyDeadline') {
            const deadline = {
              title: String(call.args?.title || 'Ôn tập tài liệu'),
              dueDate: String(
                call.args?.dueDate || new Date().toISOString().slice(0, 10)
              ),
              durationMinutes: Math.max(
                10,
                Math.min(240, Number(call.args?.durationMinutes || 30))
              ),
              priority:
                call.args?.priority === 'high' || call.args?.priority === 'low'
                  ? call.args.priority
                  : 'medium',
            };

            sendEvent({
              type: 'tool_result',
              tool: 'addStudyDeadline',
              data: deadline,
            });

            responseParts.push({
              functionResponse: {
                id: call.id,
                name: 'addStudyDeadline',
                response: {
                  status: 'success',
                  scheduledTask: deadline,
                },
              },
            });
          }
        }

        if (responseParts.length > 0) {
          const stream2 = await chat.sendMessageStream({
            message: responseParts,
          });
          for await (const chunk of stream2) {
            if (chunk.text) {
              sendEvent({ type: 'text', delta: chunk.text });
            }
          }
        }
      }

      sendEvent({ type: 'done' });
      res.end();
    } catch (err) {
      const formatted = formatGeminiError(err);
      sendEvent({ type: 'error', error: formatted.message });
      res.end();
    }
  });

  // Structured Study Aid Generator: Summary, Flashcards, or Quiz
  app.post('/api/ai/generate-study-aid', async (req: Request, res: Response) => {
    const {
      mode,
      documentTitle = 'Tài liệu học tập',
      content,
      persona = 'university',
    } = req.body as {
      mode?: 'summary' | 'flashcards' | 'quiz';
      documentTitle?: string;
      content?: string;
      persona?: PersonaType;
    };

    if (!content || typeof content !== 'string' || content.trim().length < 20) {
      res
        .status(400)
        .json({ error: 'Nội dung tài liệu không đủ để phân tích.' });
      return;
    }

    try {
      const ai = createGeminiClient();
      const truncatedContent = content.slice(0, 14000);

      if (mode === 'summary') {
        const response = await ai.models.generateContent({
          model: MODEL_ID,
          contents: `Hãy tóm tắt tài liệu "${documentTitle}" thành các ý cốt lõi dễ nhớ, công thức hoặc khái niệm quan trọng, và 2 câu hỏi tự kiểm tra bằng tiếng Việt (phù hợp đối tượng ${persona}).\n\nNội dung:\n${truncatedContent}`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                overview: {
                  type: Type.STRING,
                  description: 'Tóm tắt tổng quan 2-3 câu.',
                },
                keyPoints: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '4-6 ý trọng tâm nhất.',
                },
                reviewQuestions: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '2 câu hỏi tự kiểm tra tư duy.',
                },
              },
              required: ['overview', 'keyPoints', 'reviewQuestions'],
            },
          },
        });
        res.json(JSON.parse((response.text ?? '{}').trim()));
        return;
      }

      if (mode === 'flashcards') {
        const response = await ai.models.generateContent({
          model: MODEL_ID,
          contents: `Dựa trên tài liệu "${documentTitle}", hãy tạo 4 thẻ Flashcards chất lượng cao bằng tiếng Việt để ôn tập chủ động.\n\nNội dung:\n${truncatedContent}`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  topic: { type: Type.STRING },
                  front: { type: Type.STRING },
                  back: { type: Type.STRING },
                },
                required: ['topic', 'front', 'back'],
              },
            },
          },
        });
        res.json({ cards: JSON.parse((response.text ?? '[]').trim()) });
        return;
      }

      if (mode === 'quiz') {
        const response = await ai.models.generateContent({
          model: MODEL_ID,
          contents: `Dựa trên tài liệu "${documentTitle}", hãy tạo 4 câu hỏi trắc nghiệm kiểm tra hiểu sâu (không chỉ học vẹt) bằng tiếng Việt, kèm giải thích chi tiết.\n\nNội dung:\n${truncatedContent}`,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'Đúng 4 lựa chọn A, B, C, D.',
                  },
                  correctIndex: {
                    type: Type.INTEGER,
                    description: 'Chỉ số đáp án đúng từ 0 đến 3.',
                  },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
        });
        res.json({ questions: JSON.parse((response.text ?? '[]').trim()) });
        return;
      }

      res.status(400).json({ error: 'Chế độ tạo học liệu không hợp lệ.' });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // PDF text extraction using Gemini multimodal PDF understanding
  app.post('/api/documents/parse-pdf', async (req: Request, res: Response) => {
    const { fileName, base64Data } = req.body as {
      fileName?: string;
      base64Data?: string;
    };

    if (!base64Data || typeof base64Data !== 'string') {
      res.status(400).json({ error: 'Dữ liệu PDF không hợp lệ.' });
      return;
    }

    try {
      const ai = createGeminiClient();
      const response = await ai.models.generateContent({
        model: MODEL_ID,
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: 'application/pdf',
                data: base64Data,
              },
            },
            {
              text: `Hãy trích xuất toàn bộ nội dung văn bản học tập từ tệp PDF "${fileName || 'document.pdf'}" thành định dạng Markdown sạch sẽ với các tiêu đề (#, ##) để dùng cho hệ thống đọc và truy xuất RAG. Chỉ trả về nội dung Markdown trích xuất.`,
            },
          ],
        },
      });
      res.json({ text: (response.text ?? '').trim() });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Socratia server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
