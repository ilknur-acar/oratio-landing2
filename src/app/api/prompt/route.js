// Kullanıcının seviyesi ve kategorisine göre Gemini'den dinamik prompt üretir
// Gemini başarısız olursa statik fallback prompt döner

import { geminiFlash } from "@/lib/gemini";
import { NextResponse } from "next/server";

// UI kategori adları → Gemini'ye gönderilecek açıklamalar
const CATEGORY_MAP = {
  "Daily Life": "daily life and routines",
  Travel: "travel and places",
  Work: "work and career",
  Opinion: "opinions and society",
  Storytelling: "personal stories and memories",
};

const SYSTEM_PROMPT = `You are an English speaking coach. Generate a single speaking prompt for a language learner. Return ONLY a JSON object, no explanation, no markdown, no backticks.

Rules:
- low: simple, concrete, everyday topics (max 15 words)
- mid: slightly abstract, personal experience topics (max 20 words)
- high: opinion-based, complex, abstract topics (max 25 words)

{"prompt": "..."}`;

// Gemini başarısız olduğunda kullanılan fallback prompt'lar
const FALLBACK_PROMPTS = {
  "Daily Life": {
    low: ["Describe your morning routine.", "What do you usually eat for breakfast?", "Tell me about your home."],
    mid: ["How do you balance work and personal life?", "Describe a typical weekend for you.", "What is your favorite hobby and why?"],
    high: ["How has technology changed daily routines in modern life?", "What are the advantages and disadvantages of urban living?", "How do you manage stress in your daily life?"],
  },
  Travel: {
    low: ["Describe a place you have visited.", "What is your favorite city?", "Tell me about a trip you took."],
    mid: ["Talk about a travel experience you enjoyed.", "What do you think is the best way to travel?", "Describe your dream vacation."],
    high: ["How does traveling broaden one's perspective?", "What are the environmental impacts of mass tourism?", "Should people prioritize local travel over international trips?"],
  },
  Work: {
    low: ["What is your job?", "Describe your workplace.", "What do you like about your work?"],
    mid: ["What skills are most important in the workplace?", "How do you deal with challenges at work?", "Describe a successful project you worked on."],
    high: ["What's your opinion on remote work and its impact on productivity?", "How will automation affect the job market?", "What makes a good leader in today's work environment?"],
  },
  Opinion: {
    low: ["What is your favorite movie and why?", "Do you prefer city or countryside life?", "What is your opinion on social media?"],
    mid: ["Do you think education systems need to change?", "What are the pros and cons of social media?", "Should people work fewer hours per week?"],
    high: ["What are the ethical implications of AI in society?", "Is globalization more beneficial or harmful for developing countries?", "How should governments address climate change?"],
  },
  Storytelling: {
    low: ["Tell me about a memorable day in your life.", "Describe a funny thing that happened to you.", "Talk about your best friend."],
    mid: ["Tell me about a challenge you overcame.", "Describe a time when you helped someone.", "Talk about a person who influenced your life."],
    high: ["Tell me about a time you had to make a difficult decision.", "Describe a moment that changed your perspective on life.", "Tell me about a failure that taught you an important lesson."],
  },
};

function getFallbackPrompt(category, level) {
  const list = FALLBACK_PROMPTS[category]?.[level] ?? FALLBACK_PROMPTS["Daily Life"].mid;
  return list[Math.floor(Math.random() * list.length)];
}

export async function POST(request) {
  const { category, currentLevel } = await request.json();

  const mappedCategory = CATEGORY_MAP[category] ?? category;
  const level = ["low", "mid", "high"].includes(currentLevel) ? currentLevel : "mid";

  const userMessage = `User level: ${level}\nCategory: ${mappedCategory}`;

  try {
    const result = await geminiFlash.generateContent(
      `${SYSTEM_PROMPT}\n\n${userMessage}`
    );

    const raw = result.response.text().trim();
    const { prompt } = JSON.parse(raw);

    return NextResponse.json({ prompt });
  } catch {
    // Gemini başarısız (kota, ağ vb.) — fallback prompt döner
    const prompt = getFallbackPrompt(category, level);
    return NextResponse.json({ prompt });
  }
}
