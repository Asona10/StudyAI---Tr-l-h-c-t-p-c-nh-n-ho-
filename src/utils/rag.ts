import type { DocumentChunk, RetrievedChunk } from '../types/study';

export const MAX_TEXT_BYTES = 512 * 1024; // 512 KB
export const MAX_PDF_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Strips Vietnamese diacritics and normalizes text for accent-insensitive search & RAG retrieval.
 */
export function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

/**
 * Tokenizes normalized text into meaningful keywords (length >= 2, excluding common Vietnamese/English stopwords).
 */
const STOPWORDS = new Set([
  'va', 'la', 'cua', 'cho', 'trong', 'voi', 'cac', 'nhung', 'mot', 'nay', 'khi',
  'the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'have',
  'nhu', 've', 'den', 'tu', 'tai', 'duoc', 'khong', 'gi', 'nao', 'sao', 'hay',
]);

export function tokenizeForSearch(input: string): string[] {
  const normalized = normalizeVietnamese(input);
  const rawTokens = normalized.split(/[^a-z0-9]+/).filter(Boolean);
  return rawTokens.filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

/**
 * Splits a study document into coherent semantic chunks using headings and paragraph boundaries.
 */
export function chunkDocument(
  docId: string,
  content: string,
  maxChars = 650,
  overlapChars = 100
): DocumentChunk[] {
  const cleaned = content.replace(/\r\n/g, '\n').trim();
  if (!cleaned) {
    return [];
  }

  const lines = cleaned.split('\n');
  const sections: Array<{ heading: string; paragraphs: string[] }> = [];
  let currentHeading = 'Nội dung chính';
  let currentParagraphs: string[] = [];
  let buffer: string[] = [];

  const flushBuffer = () => {
    const joined = buffer.join(' ').trim();
    if (joined) {
      currentParagraphs.push(joined);
    }
    buffer = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^#{1,4}\s+/.test(trimmed)) {
      flushBuffer();
      if (currentParagraphs.length > 0) {
        sections.push({ heading: currentHeading, paragraphs: currentParagraphs });
      }
      currentHeading = trimmed.replace(/^#{1,4}\s+/, '').trim();
      currentParagraphs = [];
    } else if (trimmed === '') {
      flushBuffer();
    } else {
      buffer.push(trimmed);
    }
  }
  flushBuffer();
  if (currentParagraphs.length > 0 || sections.length === 0) {
    sections.push({ heading: currentHeading, paragraphs: currentParagraphs });
  }

  const chunks: DocumentChunk[] = [];
  let chunkIndex = 0;

  for (const section of sections) {
    let activeText = '';
    for (const para of section.paragraphs) {
      if (activeText.length + para.length + 1 <= maxChars) {
        activeText = activeText ? `${activeText}\n\n${para}` : para;
      } else {
        if (activeText) {
          chunks.push({
            id: `${docId}-chunk-${chunkIndex}`,
            index: chunkIndex,
            heading: section.heading,
            content: activeText,
            wordCount: activeText.split(/\s+/).filter(Boolean).length,
          });
          chunkIndex += 1;
          const tail = activeText.slice(Math.max(0, activeText.length - overlapChars)).trim();
          activeText = tail ? `${tail}\n\n${para}` : para;
        } else {
          // Paragraph itself exceeds maxChars: split cleanly by sentences
          const sentences = para.split(/(?<=[.!?])\s+/);
          let sentenceAcc = '';
          for (const sentence of sentences) {
            if (sentenceAcc.length + sentence.length + 1 <= maxChars) {
              sentenceAcc = sentenceAcc ? `${sentenceAcc} ${sentence}` : sentence;
            } else {
              if (sentenceAcc) {
                chunks.push({
                  id: `${docId}-chunk-${chunkIndex}`,
                  index: chunkIndex,
                  heading: section.heading,
                  content: sentenceAcc,
                  wordCount: sentenceAcc.split(/\s+/).filter(Boolean).length,
                });
                chunkIndex += 1;
              }
              sentenceAcc = sentence;
            }
          }
          activeText = sentenceAcc;
        }
      }
    }

    if (activeText) {
      chunks.push({
        id: `${docId}-chunk-${chunkIndex}`,
        index: chunkIndex,
        heading: section.heading,
        content: activeText,
        wordCount: activeText.split(/\s+/).filter(Boolean).length,
      });
      chunkIndex += 1;
    }
  }

  return chunks;
}

/**
 * Ranks document chunks against a user query using weighted heading + body term-frequency scoring.
 */
export function retrieveRelevantChunks(
  query: string,
  chunks: DocumentChunk[],
  topK = 3
): RetrievedChunk[] {
  if (chunks.length === 0) {
    return [];
  }

  const queryTokens = tokenizeForSearch(query);
  if (queryTokens.length === 0) {
    return chunks.slice(0, topK).map((chunk, idx) => ({
      ...chunk,
      score: Number((1 / (idx + 1)).toFixed(3)),
    }));
  }

  const scored: RetrievedChunk[] = chunks.map((chunk) => {
    const headingNorm = normalizeVietnamese(chunk.heading);
    const bodyNorm = normalizeVietnamese(chunk.content);
    let score = 0;

    for (const token of queryTokens) {
      if (headingNorm.includes(token)) {
        score += 2.5;
      }
      const matches = bodyNorm.split(token).length - 1;
      if (matches > 0) {
        score += Math.min(matches, 4) * 1.1;
      }
    }

    // Slight length normalization so dense chunks are prioritized without starving shorter key definitions
    const normFactor = Math.max(1, Math.sqrt(chunk.wordCount / 40));
    return {
      ...chunk,
      score: Number((score / normFactor).toFixed(3)),
    };
  });

  const sorted = scored.sort((a, b) => b.score - a.score || a.index - b.index);
  const nonZero = sorted.filter((c) => c.score > 0);
  if (nonZero.length > 0) {
    return nonZero.slice(0, topK);
  }
  return chunks.slice(0, topK).map((chunk, idx) => ({
    ...chunk,
    score: Number((0.25 / (idx + 1)).toFixed(3)),
  }));
}

/**
 * Validates file upload size, format, and content before indexing into the RAG store.
 */
export function validateDocumentUpload(params: {
  fileName: string;
  sizeBytes: number;
  isPdf: boolean;
  textContent?: string;
}): { valid: boolean; error?: string } {
  const { fileName, sizeBytes, isPdf, textContent } = params;
  if (!fileName.trim()) {
    return { valid: false, error: 'Tên tài liệu không được để trống.' };
  }
  if (sizeBytes <= 0) {
    return { valid: false, error: 'Tệp tài liệu trống (0 bytes).' };
  }
  const limit = isPdf ? MAX_PDF_BYTES : MAX_TEXT_BYTES;
  if (sizeBytes > limit) {
    const maxMb = (limit / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `Tệp vượt quá giới hạn cho phép (${maxMb} MB). Vui lòng chia nhỏ hoặc chọn tệp nhẹ hơn.`,
    };
  }
  if (!isPdf && (!textContent || textContent.trim().length < 20)) {
    return {
      valid: false,
      error: 'Nội dung tài liệu quá ngắn (cần tối thiểu 20 ký tự để tạo ngữ cảnh RAG).',
    };
  }
  return { valid: true };
}
