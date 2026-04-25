const FEATURES = [
  {
    title: "Stop repeating the same grammar mistake",
    body: "Every session catches the errors you can't hear yourself make — tense mistakes, missing articles, wrong verb forms. Explained, not just flagged.",
    color: "var(--cyan)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    title: "Stop reaching for the same 10 words",
    body: "Weak words bring your vocabulary score down. Oratio shows you exactly which ones — and what precise, natural-sounding alternatives to use instead.",
    color: "var(--lime)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7V4h16v3" /><path d="M9 20h6" /><path d="M12 4v16" />
      </svg>
    ),
  },
  {
    title: "Stop losing points to hesitation",
    body: "A pause in the wrong place. An \"um\" before every answer. Fluency scoring reveals the patterns you didn't know you had — so you can fix them before the exam does.",
    color: "var(--warm)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a4 4 0 014 4v6a4 4 0 01-8 0V5a4 4 0 014-4z" /><path d="M19 10a7 7 0 01-14 0" />
      </svg>
    ),
  },
  {
    title: "Practice at your actual level",
    body: "Every prompt is matched to where you are — not where you should be. Hard enough to grow. Easy enough to keep going. The system adjusts as you improve.",
    color: "var(--cyan)",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="o-section">
      <div className="o-page-max">
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>What you get</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>
            Feedback that tells you the truth.
          </h2>
          <p style={{ marginTop: 12, fontSize: 16, color: "var(--text-2)", lineHeight: 1.65, maxWidth: 480 }}>
            Not &ldquo;great effort.&rdquo; Not &ldquo;keep practicing.&rdquo; Specific. Scored. Actionable.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="o-card" style={{ padding: "28px 24px" }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10, marginBottom: 18,
                background: `color-mix(in srgb, ${f.color} 15%, transparent)`,
                color: f.color,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 10, lineHeight: 1.35 }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.75 }}>{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
