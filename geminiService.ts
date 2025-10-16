
import { GoogleGenAI } from "@google/genai";
import { type TutorConfig, type ChatMessage } from '../types';
import { SYSTEM_PROMPT_TEMPLATE } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not set in environment variables");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const generateSystemInstruction = (config: TutorConfig): string => {
  return SYSTEM_PROMPT_TEMPLATE
    .replace('{subject}', config.subject)
    .replace('{grade}', config.grade)
    .replace('{learningPace}', config.learningPace);
};

export const generateResponse = async (config: TutorConfig, history: ChatMessage[], newUserMessage: string): Promise<string> => {
  try {
    const systemInstruction = generateSystemInstruction(config);
    const model = 'gemini-2.5-flash';

    const contents = history.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    contents.push({
        role: 'user',
        parts: [{ text: newUserMessage }]
    });

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error generating response from Gemini API:", error);
    return "Ôi, có vẻ như đã có lỗi xảy ra. Em vui lòng thử lại sau nhé!";
  }
};
