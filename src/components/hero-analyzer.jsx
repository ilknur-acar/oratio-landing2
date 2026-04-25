"use client";

// Landing hero'sundaki canlı speech analyzer — auth gerektirmez
// Koyu tema için inline feedback kartları kullanır (FeedbackCard açık tema için)

import { useState } from "react";
import Link from "next/link";
import Recorder from "@/components/recorder";

const LOADING_MESSAGES = [
  "Transcribing your speech...",
  "Analyzing your grammar...",
  "Almost there...",
];

// Skora göre neon renk
function scoreColor(score) {
  if (score >= 71) return "#12f5ba";
  if (score >= 41) return "#f5c842";
  return "#ff5c5c";
}

// Koyu tema için mini feedback kartı
function DarkFeedbackCard({ category, score, comment, example }) {
  return (
    <div
      className="p-4 space-y-1"
      style={{
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "4px",
        backgroundColor: "rgba(255,255,255,0.05)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-white/60">
          {category}
        </span>
        <span className="text-2xl font-bold tabular-nums" style={{ color: scoreColor(score) }}>
          {score}
        </span>
      </div>
      <p className="text-xs text-white/80 leading-relaxed">{comment}</p>
      {example && (
        <p className="text-xs italic leading-relaxed" style={{ color: "rgba(255,255,255,0.45)" }}>
          &ldquo;{example}&rdquo;
        </p>
      )}
    </div>
  );
}

export default function HeroAnalyzer() {
  const [stage, setStage] = useState("idle"); // idle | recording | analyzing | result
  const [feedback, setFeedback] = useState(null);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  const handleRecordingStop = async (blob, mimeType) => {
    setStage("analyzing");
    setErrorMsg("");

    // Yükleme mesajlarını döngüsel ilerlet
    let i = 0;
    const msgInterval = setInterval(() => {
      i = (i + 1) % LOADING_MESSAGES.length;
      setLoadingMsgIndex(i);
    }, 1800);

    try {
      // 1. Ses → transcript
      const arrayBuffer = await blob.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString("base64");

      const transcriptRes = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64: base64, mimeType }),
      });

      const { transcript, error: tErr } = await transcriptRes.json();
      if (tErr || !transcript) {
        setErrorMsg("Something went wrong. Please try again.");
        setStage("idle");
        return;
      }

      // 2. Transcript → feedback
      const feedbackRes = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await feedbackRes.json();
      if (data.error) {
        setErrorMsg("Something went wrong. Please try again.");
        setStage("idle");
        return;
      }

      setFeedback(data);
    } catch {
      setErrorMsg("Check your internet connection and try again.");
      setStage("idle");
      return;
    } finally {
      clearInterval(msgInterval);
    }

    setStage("result");
  };

  // ── Idle: büyük "Try it" butonu ──
  if (stage === "idle") {
    return (
      <div className="flex flex-col items-center gap-3 py-6">
        {errorMsg && (
          <p className="text-xs text-center" style={{ color: "rgba(255,255,255,0.5)" }}>
            {errorMsg}
          </p>
        )}
        <button
          className="w-full font-semibold py-3 text-sm transition-opacity hover:opacity-90 min-h-12"
          style={{ backgroundColor: "#12f5ba", color: "#211951", borderRadius: "4px" }}
          onClick={() => { setErrorMsg(""); setStage("recording"); }}
        >
          Try it now — no signup needed
        </button>
        <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
          Speak for up to 60 seconds
        </p>
      </div>
    );
  }

  // ── Recording ──
  if (stage === "recording") {
    return (
      <div className="py-4">
        <Recorder onStop={handleRecordingStop} />
      </div>
    );
  }

  // ── Analyzing ──
  if (stage === "analyzing") {
    return (
      <div className="flex flex-col items-center gap-3 py-10">
        <div
          className="h-8 w-8 rounded-full border-4 border-t-transparent animate-spin"
          style={{ borderColor: "#12f5ba", borderTopColor: "transparent" }}
        />
        <p className="text-sm animate-pulse" style={{ color: "rgba(255,255,255,0.5)" }}>
          {LOADING_MESSAGES[loadingMsgIndex]}
        </p>
      </div>
    );
  }

  // ── Result: feedback + blur ──
  if (stage === "result" && feedback) {
    return (
      <div className="w-full space-y-3 py-2">
        {/* Overall skor */}
        <div className="text-center py-2">
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: "rgba(255,255,255,0.4)" }}>
            Overall score
          </p>
          <p className="text-6xl font-bold tabular-nums" style={{ color: "#12f5ba" }}>
            {feedback.overall}
          </p>
        </div>

        {/* Grammar — tam görünür */}
        <DarkFeedbackCard
          category="Grammar"
          score={feedback.grammar?.score}
          comment={feedback.grammar?.comment}
          example={feedback.grammar?.example}
        />

        {/* Vocabulary + Fluency — blur ile kapat */}
        <div className="relative">
          <div className="blur-sm select-none pointer-events-none space-y-3">
            <DarkFeedbackCard
              category="Vocabulary"
              score={feedback.vocabulary?.score}
              comment={feedback.vocabulary?.comment}
              example={feedback.vocabulary?.example}
            />
            <DarkFeedbackCard
              category="Fluency"
              score={feedback.fluency?.score}
              comment={feedback.fluency?.comment}
              example={feedback.fluency?.example}
            />
          </div>

          {/* Gradient + CTA overlay */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center pb-2"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(33,25,81,0.7) 40%, #211951 100%)" }}
          >
            <div className="flex flex-col items-center gap-2">
              <Link href="/login">
                <button
                  className="font-bold px-6 py-3 text-sm animate-bounce shadow-lg min-h-12 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "#12f5ba", color: "#211951", borderRadius: "4px" }}
                >
                  Sign up free to see full feedback
                </button>
              </Link>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                No credit card required
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
