// Transcript'i Gemini'ye gönderir, feedback JSON döner

import { geminiFlash } from "@/lib/gemini";
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are an English speech coach. Analyze the following speech transcript and return ONLY a JSON object with no explanation, no markdown, no backticks.

{
  "grammar": { "score": 0-100, "comment": "...", "example": "..." },
  "vocabulary": { "score": 0-100, "comment": "...", "example": "..." },
  "fluency": { "score": 0-100, "comment": "...", "example": "..." },
  "overall": 0-100,
  "level_estimate": "A2 | B1 | B2 | C1"
}`;

export async function POST(request) {
  const { transcript } = await request.json();

  if (!transcript?.trim()) {
    return NextResponse.json(
      { error: "No transcript provided" },
      { status: 400 }
    );
  }

  try {
    const result = await geminiFlash.generateContent(
      `${SYSTEM_PROMPT}\n\nTranscript:\n${transcript}`
    );

    const raw = result.response.text().trim();
    const feedback = JSON.parse(raw);

    return NextResponse.json(feedback);
  } catch (err) {
    console.error("Feedback error:", err?.message ?? err);
    return NextResponse.json(
      { error: "Failed to analyze transcript" },
      { status: 500 }
    );
  }
}
