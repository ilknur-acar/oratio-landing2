"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import Recorder from "@/components/recorder";
import FeedbackCard from "@/components/feedback-card";

const CATEGORIES = ["Daily Life", "Travel", "Work", "Opinion", "Storytelling"];

const LOADING_MESSAGES = [
  "Transcribing your speech…",
  "Analyzing your grammar…",
  "Checking your vocabulary…",
  "Almost there…",
];

const CEFR_TO_BAND = { A2: "low", B1: "mid", B2: "mid", C1: "high" };

function motivationalMessage(overall) {
  if (overall <= 40) return "Keep going — every practice makes you better!";
  if (overall <= 70) return "Good effort! You're making real progress.";
  return "Excellent! Your English is really shining.";
}

export default function PracticePage() {
  const [userId, setUserId] = useState(null);
  const [userLevel, setUserLevel] = useState("mid");

  const [stage, setStage] = useState("prompt");
  const [category, setCategory] = useState("Daily Life");
  const [prompt, setPrompt] = useState("");
  const [loadingPrompt, setLoadingPrompt] = useState(false);
  const [promptError, setPromptError] = useState(false);

  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [analysisError, setAnalysisError] = useState(false);
  const [loadingMsgIndex, setLoadingMsgIndex] = useState(0);

  useEffect(() => {
    const fetchProfile = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);
      const { data: profile } = await supabase
        .from("profiles").select("current_level").eq("user_id", user.id).single();
      if (profile?.current_level) setUserLevel(profile.current_level);
    };
    fetchProfile();
  }, []);

  const fetchPrompt = useCallback(async (selectedCategory, level) => {
    setLoadingPrompt(true);
    setPrompt("");
    setPromptError(false);
    try {
      const res = await fetch("/api/prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: selectedCategory, currentLevel: level }),
      });
      const data = await res.json();
      if (data.error || !data.prompt) setPromptError(true);
      else setPrompt(data.prompt);
    } catch {
      setPromptError(true);
    } finally {
      setLoadingPrompt(false);
    }
  }, []);

  useEffect(() => { fetchPrompt(category, userLevel); }, [category, userLevel, fetchPrompt]);

  useEffect(() => {
    if (stage !== "analyzing") return;
    setLoadingMsgIndex(0);
    const interval = setInterval(() => setLoadingMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length), 1800);
    return () => clearInterval(interval);
  }, [stage]);

  const handleRecordingStop = async (blob, mimeType) => {
    setStage("analyzing");
    setAnalysisError(false);

    const arrayBuffer = await blob.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    let receivedTranscript = "";
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64: base64, mimeType }),
      });
      const data = await res.json();
      if (data.error) { setAnalysisError(true); setStage("feedback"); return; }
      receivedTranscript = data.transcript ?? "";
      setTranscript(receivedTranscript);
    } catch {
      setAnalysisError(true);
      setStage("feedback");
      return;
    }

    let sessionId = null;
    if (userId) {
      const supabase = createClient();
      const { data: session } = await supabase
        .from("sessions")
        .insert({ user_id: userId, prompt, transcript: receivedTranscript, feedback: null, level_estimate: null })
        .select("id").single();
      sessionId = session?.id ?? null;
    }

    try {
      const feedbackRes = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: receivedTranscript }),
      });
      const feedbackData = await feedbackRes.json();
      if (!feedbackData.error) {
        setFeedback(feedbackData);
        if (userId) {
          const supabase = createClient();
          if (sessionId) {
            await supabase.from("sessions").update({
              feedback: { grammar: feedbackData.grammar, vocabulary: feedbackData.vocabulary, fluency: feedbackData.fluency, overall: feedbackData.overall },
              level_estimate: feedbackData.level_estimate,
            }).eq("id", sessionId);
          }
          const newBand = CEFR_TO_BAND[feedbackData.level_estimate];
          if (newBand) {
            await supabase.from("profiles").update({ current_level: newBand }).eq("user_id", userId);
            setUserLevel(newBand);
          }
        }
      }
    } catch { /* transcript still shown */ }

    setStage("feedback");
  };

  const handleTryAgain = () => { setTranscript(""); setFeedback(null); setAnalysisError(false); setStage("recording"); };
  const handleNewPrompt = () => { setTranscript(""); setFeedback(null); setAnalysisError(false); fetchPrompt(category, userLevel); setStage("prompt"); };

  return (
    <div style={{ minHeight: "100vh", padding: "16px 16px 0", maxWidth: 512, margin: "0 auto" }}>

      {/* Prompt stage */}
      {stage === "prompt" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 24 }}>
          {/* Category pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} style={{
                borderRadius: 999, padding: "6px 16px", fontSize: 13, fontWeight: 500,
                border: category === cat ? "1.5px solid var(--color-brand-cyan)" : "0.5px solid var(--color-border)",
                background: category === cat ? "rgba(0,153,204,0.08)" : "transparent",
                color: category === cat ? "var(--color-brand-cyan)" : "var(--color-text-muted)",
                cursor: "pointer", fontFamily: "inherit", transition: "border-color 0.15s",
              }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Prompt box */}
          <div style={{
            background: "var(--color-surface)", border: "0.5px solid var(--color-border)",
            borderRadius: 10, padding: 20, minHeight: 100, display: "flex", alignItems: "center",
          }}>
            {loadingPrompt ? (
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                {[80, 60].map((w, i) => (
                  <div key={i} style={{ height: 14, borderRadius: 4, background: "var(--color-border)", width: `${w}%`, opacity: 0.6 }} />
                ))}
              </div>
            ) : promptError ? (
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                Couldn&apos;t load a prompt. Try refreshing or check your connection.
              </p>
            ) : (
              <p style={{ fontSize: 16, color: "var(--color-text)", lineHeight: 1.6 }}>{prompt}</p>
            )}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => fetchPrompt(category, userLevel)} disabled={loadingPrompt} style={outlineBtn}>
              New prompt
            </button>
            <button onClick={() => setStage("recording")} disabled={!prompt || loadingPrompt}
              style={{ ...primaryBtn, opacity: (!prompt || loadingPrompt) ? 0.4 : 1 }}>
              Start recording
            </button>
          </div>
        </div>
      )}

      {/* Recording stage */}
      {stage === "recording" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 24, paddingTop: 24 }}>
          <div style={{
            background: "var(--color-surface)", border: "0.5px solid var(--color-border)",
            borderRadius: 10, padding: "12px 16px",
          }}>
            <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.5 }}>{prompt}</p>
          </div>
          <Recorder onStop={handleRecordingStop} />
        </div>
      )}

      {/* Analyzing stage */}
      {stage === "analyzing" && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 80 }}>
          <svg style={{ animation: "oSpin 0.85s linear infinite" }} width="32" height="32" viewBox="0 0 30 30" fill="none">
            <circle cx="15" cy="15" r="11" stroke="var(--color-border)" strokeWidth="2.5"/>
            <path d="M15 4a11 11 0 0111 11" stroke="var(--color-brand-cyan)" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
            {LOADING_MESSAGES[loadingMsgIndex]}
          </p>
        </div>
      )}

      {/* Feedback stage */}
      {stage === "feedback" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 24 }}>
          {analysisError ? (
            <div style={{
              background: "var(--color-surface)", border: "0.5px solid var(--color-border)",
              borderRadius: 10, padding: 24, textAlign: "center", display: "flex", flexDirection: "column", gap: 16,
            }}>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                We couldn&apos;t process your recording. Please try again.
              </p>
              <button onClick={handleTryAgain} style={{ ...primaryBtn, width: "auto", alignSelf: "center" }}>
                Try again
              </button>
            </div>
          ) : feedback ? (
            <>
              {/* Overall score */}
              <div style={{ textAlign: "center", padding: "8px 0" }}>
                <p style={{ fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--color-text-muted)", marginBottom: 4 }}>
                  Overall score
                </p>
                <p style={{
                  fontSize: 72, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1,
                  background: "linear-gradient(90deg, var(--color-brand-cyan), var(--color-brand-lime))",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>
                  {feedback.overall}
                </p>
                <p style={{ fontSize: 13, color: "var(--color-text-muted)", marginTop: 6 }}>
                  {motivationalMessage(feedback.overall)}
                </p>
              </div>

              {/* Category cards */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 10 }}>
                <FeedbackCard category="Grammar"    score={feedback.grammar?.score}    comment={feedback.grammar?.comment}    example={feedback.grammar?.example} />
                <FeedbackCard category="Vocabulary" score={feedback.vocabulary?.score} comment={feedback.vocabulary?.comment} example={feedback.vocabulary?.example} />
                <FeedbackCard category="Fluency"    score={feedback.fluency?.score}    comment={feedback.fluency?.comment}    example={feedback.fluency?.example} />
              </div>

              {/* Transcript */}
              {transcript && (
                <details style={{ fontSize: 13 }}>
                  <summary style={{ cursor: "pointer", color: "var(--color-text-muted)", userSelect: "none" }}>
                    View transcript
                  </summary>
                  <p style={{
                    marginTop: 8, borderRadius: 10, border: "0.5px solid var(--color-border)",
                    padding: "12px 14px", fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6,
                  }}>
                    {transcript}
                  </p>
                </details>
              )}
            </>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
                We couldn&apos;t score your session. Here&apos;s what we heard:
              </p>
              <div style={{
                borderRadius: 10, border: "0.5px solid var(--color-border)", padding: 16,
                fontSize: 14, lineHeight: 1.6, color: "var(--color-text)", minHeight: 80,
              }}>
                {transcript || <span style={{ color: "var(--color-text-muted)", fontStyle: "italic" }}>No speech detected.</span>}
              </div>
            </div>
          )}

          {!analysisError && (
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handleTryAgain} style={outlineBtn}>Try again</button>
              <button onClick={handleNewPrompt} style={primaryBtn}>New prompt</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const primaryBtn = {
  flex: 1, background: "var(--color-brand-cyan)", color: "#fff", borderRadius: 999,
  padding: "11px 24px", fontSize: 15, fontWeight: 600, border: "none",
  cursor: "pointer", fontFamily: "inherit",
};
const outlineBtn = {
  flex: 1, background: "transparent", color: "var(--color-text)", borderRadius: 999,
  padding: "11px 24px", fontSize: 15, fontWeight: 600,
  border: "0.5px solid var(--color-border)", cursor: "pointer", fontFamily: "inherit",
};
