import { GoogleGenAI, Type } from "@google/genai";
import { LiteracyTest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateLiteracyTest(theme: string): Promise<LiteracyTest> {
  const model = "gemini-3-flash-preview";
  const prompt = `Buatlah tes literasi Bahasa Indonesia untuk siswa SMA tingkat mahir. 
  Tema: ${theme}.
  
  Tes harus berisi:
  1. Sebuah bacaan (teks informatif atau sastra) sepanjang 3-5 paragraf berkualitas tinggi.
  2. 5 pertanyaan pilihan ganda yang menguji kemampuan:
     - Menemukan informasi tersurat.
     - Menyimpulkan isi bacaan.
     - Menganalisis makna kata/konteks.
     - Mengevaluasi pesan atau opini penulis.
  
  Pastikan format jawaban adalah JSON yang valid.`;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          theme: { type: Type.STRING },
          readingPassage: { type: Type.STRING },
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                type: { type: Type.STRING },
                text: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      text: { type: Type.STRING }
                    },
                    required: ["id", "text"]
                  }
                },
                correctAnswer: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["id", "type", "text", "options", "correctAnswer", "explanation"]
            }
          }
        },
        required: ["title", "theme", "readingPassage", "questions"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Gagal mengambil konten dari AI.");
  
  return JSON.parse(text) as LiteracyTest;
}

export async function analyzePerformance(test: LiteracyTest, userAnswers: Record<string, string>): Promise<string> {
  const model = "gemini-3-flash-preview";
  
  const performanceData = test.questions.map(q => ({
    question: q.text,
    userAnswer: userAnswers[q.id],
    correctAnswer: q.correctAnswer,
    isCorrect: userAnswers[q.id] === q.correctAnswer
  }));

  const prompt = `Berikan analisis singkat dan motivasi untuk siswa SMA berdasarkan hasil tes literasi mereka.
  Judul Tes: ${test.title}
  Skor: ${performanceData.filter(d => d.isCorrect).length} dari ${test.questions.length}
  
  Detail Pertanyaan:
  ${JSON.stringify(performanceData)}
  
  Gunakan bahasa Indonesia yang menyemangati, edukatif, dan formal-santai khas guru yang berpikiran maju.`;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt
  });

  return response.text || "Teruslah berlatih untuk meningkatkan kemampuan literasimu!";
}
