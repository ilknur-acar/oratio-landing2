const TESTIMONIALS = [
  {
    name: "Maria S.",
    country: "Brazil",
    job: "Job interviews",
    quote: "I had three job interviews in English and failed all of them. Two weeks with Oratio, I stopped second-guessing my grammar mid-sentence — and stopped making the same mistakes. Then I got an offer.",
    metric: "+23 pts Grammar",
    color: "var(--cyan)",
  },
  {
    name: "Kenji T.",
    country: "Japan",
    job: "IELTS preparation",
    quote: "I knew the words. I just took too long to say them. Seeing my fluency score for the first time was the most honest feedback I'd ever gotten about my English. No teacher had ever put a number on it.",
    metric: "+19 pts Fluency",
    color: "var(--warm)",
  },
  {
    name: "Priya M.",
    country: "India",
    job: "IELTS Band 7",
    quote: "I was stuck at 5.5 in IELTS speaking for two attempts. I didn't need more lessons — I needed to hear myself and fix the right things. Oratio showed me exactly what those were.",
    metric: "+31 pts Vocabulary",
    color: "var(--lime)",
  },
];

export default function Testimonials() {
  return (
    <section className="o-section">
      <div className="o-page-max">
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>Results</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>
            Real people. Real jobs.<br />Real progress.
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: 16 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="o-card" style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{
                  fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em",
                  color: t.color,
                  background: `color-mix(in srgb, ${t.color} 12%, transparent)`,
                  borderRadius: 999, padding: "4px 10px",
                }}>
                  {t.job}
                </span>
              </div>
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none">
                <path d="M0 20V12C0 5.373 4.477 1.12 13.43 0L14.857 2.8C11.048 3.68 9.143 5.84 9.143 9.28H13.143V20H0ZM14.857 20V12C14.857 5.373 19.334 1.12 28.287 0L29.714 2.8C25.905 3.68 24 5.84 24 9.28H28V20H14.857Z" fill="var(--border)" />
              </svg>
              <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text)", flex: 1 }}>{t.quote}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{t.country}</div>
                </div>
                <span style={{
                  fontSize: 12, fontWeight: 700, color: t.color,
                  background: `color-mix(in srgb, ${t.color} 12%, transparent)`,
                  borderRadius: 999, padding: "5px 12px",
                }}>
                  {t.metric}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
