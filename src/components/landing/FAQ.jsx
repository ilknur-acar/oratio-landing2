"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "Will this actually help me pass IELTS, TOEFL, or YÖKDİL?",
    a: "Oratio scores your grammar, vocabulary, and fluency — the same three axes IELTS, TOEFL, and YÖKDİL speaking sections assess. It won't replace your exam prep, but it will tell you exactly where your speaking is weak. Knowing what to fix is more valuable than more practice of the same mistakes.",
  },
  {
    q: "I'm embarrassed about my English. Will I feel judged?",
    a: "No. There's no teacher watching. No classmate to impress. Just you, your voice, and an AI that only cares about helping you improve. You can practice the same sentence 50 times without anyone knowing. That's the point.",
  },
  {
    q: "What's one credit, exactly?",
    a: "One credit = one full session. You pick a topic, record yourself speaking for up to 60 seconds, and get a complete grammar, vocabulary, and fluency score — with specific comments and examples. Credits don't expire. Use them when you're ready.",
  },
  {
    q: "How accurate is the AI? Can it really replace a tutor?",
    a: "Oratio uses Google Gemini 2.0 — one of the most capable AI models available. It catches grammar errors, weak vocabulary patterns, and fluency issues that most teachers would flag. It's a practice tool, not a certified examiner. The goal is to help you identify your patterns and fix them faster than you would on your own.",
  },
  {
    q: "Does it work on my phone?",
    a: "Yes. Oratio is built mobile-first. It works on any modern browser on iOS or Android — no download, no install, no App Store. Open it, speak, get feedback.",
  },
  {
    q: "What if it doesn't work for me?",
    a: "Email us within 7 days of purchase. We'll refund your unused credits. No questions asked.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="o-card"
      style={{ overflow: "hidden", cursor: "pointer" }}
      onClick={() => setOpen((o) => !o)}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 24px" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text)", lineHeight: 1.4 }}>{q}</span>
        <svg
          width="16" height="16" viewBox="0 0 16 16" fill="none"
          style={{ flexShrink: 0, transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
        >
          <path d="M3 6l5 5 5-5" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {open && (
        <div style={{ padding: "0 24px 20px", fontSize: 14, color: "var(--text-2)", lineHeight: 1.8, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="o-section">
      <div className="o-page-max" style={{ maxWidth: 720 }}>
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>Questions</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>
            The things you&apos;re wondering about.
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ITEMS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
