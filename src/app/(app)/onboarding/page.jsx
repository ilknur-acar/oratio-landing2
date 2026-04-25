"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";
import { VOCABULARY_ROUNDS, calculateLevelScore, scoreToBand } from "@/lib/level";

const EXAM_OPTIONS = ["IELTS", "TOEFL", "YÖKDİL", "No, just improving"];
const DURATION_OPTIONS = ["Just started", "1–2 years", "3+ years"];

const RESULT_MESSAGES = {
  low: "We'll get you there — let's start building your confidence!",
  mid: "Nice foundation! Let's take your speaking to the next level.",
  high: "Impressive! Let's fine-tune your fluency.",
};

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const [age, setAge] = useState("");
  const [examGoal, setExamGoal] = useState("");
  const [studyDuration, setStudyDuration] = useState("");

  const [currentRound, setCurrentRound] = useState(0);
  const [selectedPerRound, setSelectedPerRound] = useState(
    Array.from({ length: 5 }, () => new Set())
  );

  const [levelBand, setLevelBand] = useState("");
  const [levelScore, setLevelScore] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const handleAboutContinue = () => {
    if (!age || !examGoal || !studyDuration) return;
    setStep(2);
  };

  const toggleWord = (word) => {
    setSelectedPerRound((prev) => {
      const updated = prev.map((s) => new Set(s));
      if (updated[currentRound].has(word)) {
        updated[currentRound].delete(word);
      } else {
        updated[currentRound].add(word);
      }
      return updated;
    });
  };

  const handleRoundNext = () => {
    if (currentRound < 4) {
      setCurrentRound((r) => r + 1);
      return;
    }
    const allSelected = VOCABULARY_ROUNDS.flatMap((round, i) =>
      round.filter((w) => selectedPerRound[i].has(w.word))
    );
    const score = calculateLevelScore(allSelected);
    const band = scoreToBand(score);
    setLevelScore(score);
    setLevelBand(band);
    setStep(3);
  };

  const handleLetsGo = async () => {
    setSaving(true);
    setSaveError(false);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const { error } = await supabase.from("profiles").upsert({
        user_id: user.id,
        age: parseInt(age, 10),
        exam_goal: examGoal,
        study_duration: studyDuration,
        initial_level_score: levelScore,
        current_level: levelBand,
        onboarding_completed: true,
      });
      if (error) { setSaveError(true); setSaving(false); return; }
      router.push("/practice");
    } catch {
      setSaveError(true);
      setSaving(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ width: "100%", maxWidth: 480, display: "flex", flexDirection: "column", gap: 32 }}>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{
              height: 4, width: 48, borderRadius: 999, transition: "background 0.2s",
              background: s <= step ? "var(--color-brand-cyan)" : "var(--color-border)",
            }} />
          ))}
        </div>

        {/* Step 1: About */}
        {step === 1 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <h1 style={heading}>Tell us about yourself</h1>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle} htmlFor="age">How old are you?</label>
              <input
                id="age" type="number" min={5} max={100} placeholder="25"
                value={age} onChange={(e) => setAge(e.target.value)}
                style={{ ...inputStyle, width: 120 }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>Are you preparing for an exam?</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {EXAM_OPTIONS.map((opt) => (
                  <button key={opt} onClick={() => setExamGoal(opt)}
                    style={choiceBtn(examGoal === opt)}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={labelStyle}>How long have you been studying English?</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {DURATION_OPTIONS.map((opt) => (
                  <button key={opt} onClick={() => setStudyDuration(opt)}
                    style={choiceBtn(studyDuration === opt)}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAboutContinue}
              disabled={!age || !examGoal || !studyDuration}
              style={{ ...primaryBtn, opacity: (!age || !examGoal || !studyDuration) ? 0.4 : 1 }}
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Vocabulary test */}
        {step === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
                  Round {currentRound + 1} of 5
                </span>
              </div>
              {/* Progress bar */}
              <div style={{ height: 5, borderRadius: 3, background: "var(--color-border)", overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 3, background: "var(--color-brand-cyan)",
                  width: `${((currentRound + 1) / 5) * 100}%`, transition: "width 300ms ease-out",
                }} />
              </div>
            </div>

            <div>
              <h1 style={heading}>Which words do you know?</h1>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", marginTop: 4 }}>
                Pick the words you know to find your level
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {VOCABULARY_ROUNDS[currentRound].map(({ word }) => {
                const selected = selectedPerRound[currentRound].has(word);
                return (
                  <button key={word} onClick={() => toggleWord(word)}
                    style={choiceBtn(selected)}>
                    {word}
                  </button>
                );
              })}
            </div>

            <button onClick={handleRoundNext} style={primaryBtn}>
              {currentRound < 4 ? "Next" : "See my result"}
            </button>
          </div>
        )}

        {/* Step 3: Result */}
        {step === 3 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 24, textAlign: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%", margin: "0 auto",
                background: "rgba(0,153,204,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
                  stroke="var(--color-brand-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <h1 style={{ ...heading, textAlign: "center" }}>{RESULT_MESSAGES[levelBand]}</h1>
              <p style={{ fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6 }}>
                We&apos;ll personalize your practice sessions based on your level.
              </p>
            </div>

            {saveError && (
              <p style={{ fontSize: 13, color: "var(--color-brand-warm)" }}>
                Something went wrong. Check your connection and try again.
              </p>
            )}

            <button onClick={handleLetsGo} disabled={saving}
              style={{ ...primaryBtn, opacity: saving ? 0.7 : 1 }}>
              {saving ? "Setting things up…" : "Let's go"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const heading = { fontSize: 24, fontWeight: 700, color: "var(--color-text)", margin: 0 };
const labelStyle = { fontSize: 13, fontWeight: 500, color: "var(--color-text)" };
const inputStyle = {
  padding: "10px 14px", borderRadius: 10, fontSize: 15,
  border: "0.5px solid var(--color-border)", background: "var(--color-bg)",
  color: "var(--color-text)", outline: "none", fontFamily: "inherit",
};
const primaryBtn = {
  background: "var(--color-brand-cyan)", color: "#fff", borderRadius: 999,
  padding: "11px 24px", fontSize: 15, fontWeight: 600, border: "none",
  cursor: "pointer", fontFamily: "inherit", width: "100%",
};
const choiceBtn = (selected) => ({
  padding: "12px 16px", borderRadius: 10, fontSize: 14, fontWeight: 500,
  border: selected ? "1.5px solid var(--color-brand-cyan)" : "0.5px solid var(--color-border)",
  background: selected ? "rgba(0,153,204,0.08)" : "var(--color-surface)",
  color: selected ? "var(--color-brand-cyan)" : "var(--color-text)",
  cursor: "pointer", fontFamily: "inherit", textAlign: "left", transition: "border-color 0.15s, background 0.15s",
  minHeight: 48,
});
