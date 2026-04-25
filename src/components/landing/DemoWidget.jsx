"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const TRANSCRIPT =
  "I think that working in a team is very important because, um, it helps you to develop better communication skills and also you can learn from other people's experience.";

const SCORES = [
  { key: "grammar",    label: "Grammar",    score: 81, color: "var(--cyan)" },
  { key: "vocabulary", label: "Vocabulary", score: 68, color: "var(--lime)" },
  { key: "fluency",    label: "Fluency",    score: 74, color: "var(--warm)" },
];

const FEEDBACK = [
  {
    key: "grammar", colorVar: "var(--cyan)",
    issues: [
      { tag: "Verb form", text: '"it helps you to develop" → "it can help you develop"' },
      { tag: "Article",   text: 'Missing "the" before "team" in formal register' },
    ],
  },
  {
    key: "vocabulary", colorVar: "var(--lime)",
    issues: [
      { tag: "Weak word", text: '"very important" — try "essential" or "crucial"' },
      { tag: "Filler",    text: '"um" detected (×1) — pause instead of vocalizing' },
    ],
  },
  {
    key: "fluency", colorVar: "var(--warm)",
    issues: [
      { tag: "Hesitation", text: '1.4 s pause before "communication"' },
      { tag: "Pace",       text: "Speech rate: 112 wpm (target 130–160 wpm)" },
    ],
  },
];

function useCountUp(target, active, delay = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) { setVal(0); return; }
    let start = null;
    let raf;
    const dur = 900;
    const step = (ts) => {
      if (!start) start = ts + delay;
      const elapsed = Math.max(0, ts - start);
      const p = Math.min(elapsed / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(ease * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, delay]);
  return val;
}

function ScoreCard({ label, score, color, active, delay }) {
  const count = useCountUp(score, active, delay);
  return (
    <div className="o-card" style={{ padding: "18px 20px", flex: "1 1 130px" }}>
      <div style={{ fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--text-2)", marginBottom: 10 }}>
        {label}
      </div>
      <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: "-0.025em", color, lineHeight: 1, marginBottom: 14 }}>
        {count}
      </div>
      <div style={{ height: 4, borderRadius: 4, background: "var(--surface2)", overflow: "hidden" }}>
        <div
          className="o-score-bar-fill"
          style={{ height: "100%", borderRadius: 4, background: color, width: active ? `${score}%` : "0%" }}
        />
      </div>
    </div>
  );
}

export default function DemoWidget() {
  const [phase, setPhase] = useState("idle");
  const [transcript, setTranscript] = useState("");
  const [charIdx, setCharIdx] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (phase !== "recording") return;
    if (charIdx < TRANSCRIPT.length) {
      timerRef.current = setTimeout(() => {
        setTranscript(TRANSCRIPT.slice(0, charIdx + 1));
        setCharIdx((i) => i + 1);
      }, charIdx === 0 ? 500 : 36);
    } else {
      timerRef.current = setTimeout(() => setPhase("processing"), 400);
    }
    return () => clearTimeout(timerRef.current);
  }, [phase, charIdx]);

  useEffect(() => {
    if (phase !== "processing") return;
    timerRef.current = setTimeout(() => setPhase("results"), 1200);
    return () => clearTimeout(timerRef.current);
  }, [phase]);

  const reset = () => {
    clearTimeout(timerRef.current);
    setPhase("idle");
    setTranscript("");
    setCharIdx(0);
  };

  const statusDot = phase === "recording" ? "#ef4444" : phase === "results" ? "var(--lime)" : "var(--text-3)";

  return (
    <div className="o-card" style={{ maxWidth: 580, margin: "0 auto", overflow: "hidden" }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "14px 20px", borderBottom: "1px solid var(--border)",
        background: phase === "recording" ? "rgba(0,153,204,0.05)" : "transparent",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: statusDot }} />
          <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-2)" }}>
            {phase === "idle" && "Live Demo"}
            {phase === "recording" && "Listening"}
            {phase === "processing" && "Analyzing"}
            {phase === "results" && "Results ready"}
          </span>
        </div>
        {phase !== "idle" && (
          <button onClick={reset} style={{ fontSize: 12, color: "var(--text-3)", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
            Reset
          </button>
        )}
      </div>

      <div style={{ padding: "32px 24px" }}>
        {phase === "idle" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
            <p style={{ fontSize: 14, color: "var(--text-2)", textAlign: "center", lineHeight: 1.65, maxWidth: 300 }}>
              Press the mic for a sample analysis. No account needed.
            </p>
            <button
              onClick={() => setPhase("recording")}
              className="o-cta-hero"
              style={{
                position: "relative", width: 72, height: 72, borderRadius: "50%",
                background: "var(--cyan)", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
              aria-label="Start demo"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="8" y="2" width="8" height="13" rx="4" fill="white" />
                <path d="M5 10a7 7 0 0014 0" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
                <line x1="9" y1="21" x2="15" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <span style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.09em", color: "var(--text-3)" }}>
              Tap to start
            </span>
          </div>
        )}

        {phase === "recording" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <button
                onClick={() => { clearTimeout(timerRef.current); setPhase("processing"); }}
                className="o-mic-recording"
                style={{
                  position: "relative", width: 52, height: 52, borderRadius: "50%",
                  background: "#ef4444", border: "none", cursor: "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                }}
                aria-label="Stop recording"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="6" y="6" width="12" height="12" rx="2" fill="white" />
                </svg>
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 3, height: 36 }}>
                {[...Array(7)].map((_, i) => <div key={i} className="o-wave-bar" style={{ height: 5 }} />)}
              </div>
            </div>
            <div style={{
              background: "var(--surface2)", borderRadius: 10, border: "1px solid var(--border)",
              padding: "14px 16px", minHeight: 80, fontSize: 15, lineHeight: 1.65, color: "var(--text)",
            }}>
              {transcript
                ? <>{transcript}<span style={{ display: "inline-block", width: 2, height: 15, background: "var(--cyan)", marginLeft: 2, verticalAlign: "middle" }} /></>
                : <span style={{ color: "var(--text-3)" }}>Speak now…</span>
              }
            </div>
          </div>
        )}

        {phase === "processing" && (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, padding: "16px 0" }}>
            <svg className="o-spin" width="30" height="30" viewBox="0 0 30 30" fill="none">
              <circle cx="15" cy="15" r="11" stroke="var(--surface2)" strokeWidth="2.5" />
              <path d="M15 4a11 11 0 0111 11" stroke="var(--cyan)" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <div style={{ display: "flex", flexDirection: "column", gap: 7, width: "100%", maxWidth: 240 }}>
              {["Checking grammar", "Scoring vocabulary", "Measuring fluency"].map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 9, opacity: 1 - i * 0.3 }}>
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: "var(--cyan)", flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: "var(--text-2)" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {phase === "results" && (
          <div>
            <div style={{
              background: "var(--surface2)", borderRadius: 10, border: "1px solid var(--border)",
              padding: "12px 14px", fontSize: 14, lineHeight: 1.7, color: "var(--text)", marginBottom: 20,
            }}>
              {TRANSCRIPT}
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              {SCORES.map((s, i) => (
                <ScoreCard key={s.key} label={s.label} score={s.score} color={s.color} active={true} delay={i * 120} />
              ))}
            </div>
            <div style={{ position: "relative", borderRadius: 12, overflow: "hidden" }}>
              <div className="o-feedback-blur o-card" style={{ padding: "16px", borderRadius: 12 }}>
                {FEEDBACK.map((f) => (
                  <div key={f.key} style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: f.colorVar, marginBottom: 7 }}>
                      {f.key}
                    </div>
                    {f.issues.map((iss, j) => (
                      <div key={j} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 5 }}>
                        <span style={{ fontSize: 10, fontWeight: 600, color: f.colorVar, whiteSpace: "nowrap", marginTop: 3 }}>{iss.tag}</span>
                        <span style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.5 }}>{iss.text}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, var(--surface) 52%, transparent)",
                display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 22,
              }}>
                <Link href="#signup" style={{
                  background: "var(--cyan)", color: "#fff", borderRadius: 999,
                  padding: "11px 24px", fontSize: 14, fontWeight: 700, textDecoration: "none",
                }}>
                  Sign up free to see full feedback
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
