
import { GoogleGenAI, Type } from "@google/genai";
import { Quiz } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const quizSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: "An array of 5 multiple-choice quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          questionText: {
            type: Type.STRING,
            description: "The text of the quiz question."
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 possible string answers.",
            items: { type: Type.STRING }
          },
          correctAnswerIndex: {
            type: Type.INTEGER,
            description: "The 0-based index of the correct answer in the 'options' array."
          }
        },
        required: ["questionText", "options", "correctAnswerIndex"]
      }
    }
  },
  required: ["questions"]
};


export const generateQuiz = async (topic: string): Promise<Quiz> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a 5-question multiple-choice quiz about ${topic}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const jsonText = response.text.trim();
    const quizData: Quiz = JSON.parse(jsonText);

    // Basic validation
    if (!quizData.questions || !Array.isArray(quizData.questions) || quizData.questions.length === 0) {
        throw new Error("Invalid quiz data structure received from API.");
    }
    
    return quizData;

  } catch (error) {
    console.error("Error generating quiz:", error);
    throw new Error("Failed to generate quiz. The topic might be too specific or the API is currently unavailable. Please try again.");
  }
};
