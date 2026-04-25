const STEPS = [
  { num: "01", title: "Pick a topic",   body: "Choose from five categories or go freestyle. There's no wrong topic. No script needed." },
  { num: "02", title: "Just talk",      body: "60 seconds. The AI listens to every word — grammar, vocabulary, pace, hesitation. All of it." },
  { num: "03", title: "See what to fix", body: "Scored. Explained. Specific. You know exactly what to practice next — not a vague \"keep improving.\"" },
];

export default function HowItWorks() {
  return (
    <section className="o-section">
      <div className="o-page-max">
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>How it works</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>
            Three minutes.<br />Real feedback.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {STEPS.map((step, i) => (
            <div key={i} className="o-card" style={{ padding: "32px 28px", position: "relative", overflow: "hidden" }}>
              <div style={{
                position: "absolute", top: -8, right: 20,
                fontSize: 88, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1,
                color: "var(--border)", userSelect: "none",
              }}>
                {step.num}
              </div>
              <div style={{
                width: 36, height: 36, borderRadius: 10, background: "var(--cyan-dim)",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20,
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "var(--cyan)" }}>{i + 1}</span>
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--text)", marginBottom: 10 }}>{step.title}</h3>
              <p style={{ fontSize: 15, color: "var(--text-2)", lineHeight: 1.65 }}>{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
