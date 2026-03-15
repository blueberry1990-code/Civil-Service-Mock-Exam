import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";
import { QUESTION_BANK } from "../data/questions";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const geminiService = {
  async generateMockQuestions(category: string, difficulty: string = 'Medium', count: number = 10, excludeIds: string[] = []) {
    // Try AI first, fallback to bank if it fails or for variety
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate ${count} unique multiple-choice questions for a Civil Service Exam.
        Category: ${category} (If 'Mixed', provide a balanced mix of General Information, Numerical Reasoning, Verbal Ability, Philippine Constitution, Mathematics, English Grammar, and English Vocabulary).
        Difficulty: ${difficulty}
        ${excludeIds.length > 0 ? `Exclude: ${excludeIds.slice(0, 10).join(", ")}` : ""}
        
        Requirements:
        1. Unique, random questions.
        2. Include question, 4 options (A-D), correct answer, and brief explanation.
        3. Format as JSON array.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          maxOutputTokens: 2048,
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                question: { type: Type.STRING },
                options: {
                  type: Type.OBJECT,
                  properties: {
                    A: { type: Type.STRING },
                    B: { type: Type.STRING },
                    C: { type: Type.STRING },
                    D: { type: Type.STRING },
                  },
                  required: ["A", "B", "C", "D"],
                },
                correctAnswer: { type: Type.STRING },
                explanation: { type: Type.STRING },
                category: { type: Type.STRING },
              },
              required: ["question", "options", "correctAnswer", "explanation"],
            },
          },
        },
      });
      const questions = JSON.parse(response.text || "[]");
      // Ensure AI generated questions have IDs if missing
      return questions.map((q: any, idx: number) => ({
        ...q,
        id: q.id || `ai-${Date.now()}-${idx}`
      }));
    } catch (error) {
      console.error("AI Generation failed, falling back to Question Bank", error);
      return this.getQuestionsFromBank(category, count, excludeIds);
    }
  },

  getQuestionsFromBank(category: string, count: number = 10, excludeIds: string[] = []) {
    let filtered = QUESTION_BANK.filter(q => !excludeIds.includes(q.id));
    
    if (category !== 'Mixed' && category !== 'General Information' && category !== 'Numerical Reasoning' && category !== 'Verbal Ability' && category !== 'Philippine Constitution' && category !== 'Mathematics' && category !== 'English Grammar' && category !== 'English Vocabulary') {
        // If it's a specific category not in our bank, we might just return random ones
    } else if (category !== 'Mixed') {
        filtered = filtered.filter(q => q.category === category);
    }
    
    // Randomize and pick count
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  },

  async getSocraticHint(question: string, options: any, userContext: string = "") {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Socratic tutor for Civil Service Exam. 
      Question: "${question}"
      Options: ${JSON.stringify(options)}
      ${userContext ? `Student thought: ${userContext}` : ""}
      
      DO NOT give the answer. Provide a brief hint or leading question.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        maxOutputTokens: 150
      }
    });
    return response.text;
  },

  async analyzePerformance(results: any[]) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze Civil Service mock results: ${JSON.stringify(results)}.
      Identify strengths/weaknesses. 
      Generate a 7-day study plan in Markdown.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        maxOutputTokens: 1024
      }
    });
    return response.text;
  },

  async getExplanation(question: string, userAnswer: string, correctAnswer: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain why the correct answer to this Civil Service Exam question is "${correctAnswer}".
      Question: "${question}"
      User selected: "${userAnswer}"
      
      Provide a clear, educational explanation in Markdown.`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        maxOutputTokens: 500
      }
    });
    return response.text;
  }
};
