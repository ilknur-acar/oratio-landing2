// Ses kaydını Gemini'ye gönderir, yalnızca transcript döner
// Feedback analizi sonraki adımda eklenecek

import { geminiFlash } from "@/lib/gemini";
import { NextResponse } from "next/server";

export async function POST(request) {
  const { audioBase64, mimeType } = await request.json();

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: "Transcribe the following audio exactly as spoken. Return only the transcript text — no punctuation corrections, no explanations, just the words.",
        },
        {
          inlineData: {
            mimeType: mimeType.split(";")[0], // codecs kısmını çıkar
            data: audioBase64,
          },
        },
      ],
    },
  ];

  try {
    const result = await geminiFlash.generateContent({ contents });
    const transcript = result.response.text().trim();
    return NextResponse.json({ transcript });
  } catch (err) {
    const msg = err?.message ?? "";
    const isQuota = msg.includes("429") || msg.includes("quota") || msg.includes("Too Many Requests");
    console.error("[analyze] Gemini error:", msg);
    return NextResponse.json(
      {
        error: isQuota
          ? "API quota exceeded. Please try again later or check your Gemini billing."
          : "Failed to transcribe audio",
      },
      { status: isQuota ? 429 : 500 }
    );
  }
}
