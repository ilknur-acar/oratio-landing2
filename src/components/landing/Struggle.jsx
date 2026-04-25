const PAINS = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    body: "You're preparing for an exam. Reading and writing are fine. But the speaking section keeps your score down — and you're not sure why.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 2l4 4-4 4" />
        <path d="M3 11V9a4 4 0 014-4h14" />
        <path d="M7 22l-4-4 4-4" />
        <path d="M21 13v2a4 4 0 01-4 4H3" />
      </svg>
    ),
    body: "You practice alone. But practicing alone means you only repeat what you already know. Nobody tells you what you're doing wrong. So you keep doing it.",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1a4 4 0 014 4v6a4 4 0 01-8 0V5a4 4 0 014-4z" />
        <path d="M19 10a7 7 0 01-14 0" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <line x1="9" y1="21" x2="15" y2="21" />
      </svg>
    ),
    body: "In the moment, you know what you want to say. But the words come out wrong — or don't come out at all. Then you replay it for hours afterwards.",
  },
];

export default function Struggle() {
  return (
    <section className="o-section">
      <div className="o-page-max">
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>Sound familiar?</div>
          <h2 style={{
            fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800,
            letterSpacing: "-0.03em", color: "var(--text)", maxWidth: 600,
          }}>
            You study hard.<br />But when it&apos;s time to speak, something stops.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {PAINS.map((pain, i) => (
            <div key={i} className="o-card" style={{ padding: "28px 26px", display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: "var(--cyan-dim)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {pain.icon}
              </div>
              <p style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.75 }}>
                {pain.body}
              </p>
            </div>
          ))}
        </div>

        <div style={{
          marginTop: 40, padding: "20px 28px",
          borderLeft: "3px solid var(--cyan)",
          background: "var(--cyan-dim)",
          borderRadius: "0 12px 12px 0",
          maxWidth: 600,
        }}>
          <p style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.7, fontWeight: 500 }}>
            You&apos;re not bad at speaking English.<br />
            <span style={{ color: "var(--text-2)", fontWeight: 400 }}>
              You just haven&apos;t had a way to practice — and hear exactly what to fix.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
