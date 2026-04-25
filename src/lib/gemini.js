// Gemini API istemcisi

import { GoogleGenerativeAI } from "@google/generative-ai";

const genai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Hızlı görevler için flash modeli
export const geminiFlash = genai.getGenerativeModel({
  model: "gemini-2.0-flash",
});
