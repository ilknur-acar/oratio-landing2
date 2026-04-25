import Link from "next/link";

const PACKS = [
  {
    name: "Starter",
    price: 9,
    credits: 100,
    perSession: "0.09",
    highlight: false,
    perks: ["100 AI sessions", "Grammar + vocabulary + fluency scores", "Progress tracking", "Email support"],
  },
  {
    name: "Plus",
    price: 19,
    credits: 250,
    perSession: "0.076",
    highlight: true,
    badge: "Most popular",
    perks: ["250 AI sessions", "Grammar + vocabulary + fluency scores", "Progress tracking", "Priority support"],
  },
  {
    name: "Pro",
    price: 39,
    credits: 600,
    perSession: "0.065",
    highlight: false,
    perks: ["600 AI sessions", "Grammar + vocabulary + fluency scores", "Progress tracking", "Priority support"],
  },
];

export default function Pricing() {
  return (
    <section className="o-section">
      <div className="o-page-max">
        <div style={{ marginBottom: 52 }}>
          <div className="o-overline" style={{ marginBottom: 14 }}>Pricing</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>
            Pay once.<br />Practice until you&apos;re ready.
          </h2>
          <p style={{ marginTop: 12, fontSize: 16, color: "var(--text-2)", lineHeight: 1.65, maxWidth: 520 }}>
            No monthly fees. No subscriptions. 1 session = 1 credit. Credits don&apos;t expire — practice at your own pace.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, alignItems: "start" }}>
          {PACKS.map((pack) => (
            <div
              key={pack.name}
              className="o-card"
              style={{
                padding: "32px 28px",
                border: pack.highlight ? "1.5px solid var(--cyan)" : "1px solid var(--border)",
                position: "relative",
              }}
            >
              {pack.badge && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: "var(--cyan)", color: "#fff",
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.06em",
                  padding: "4px 14px", borderRadius: 999, whiteSpace: "nowrap",
                }}>
                  {pack.badge}
                </div>
              )}

              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-2)", marginBottom: 8 }}>{pack.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                  <span style={{ fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", color: "var(--text)" }}>${pack.price}</span>
                </div>
                <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
                  {pack.credits} credits · ${pack.perSession}/session
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                {pack.perks.map((perk, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="7" fill={pack.highlight ? "var(--cyan)" : "var(--surface2)"} />
                      <path d="M4 7l2 2 4-4" stroke={pack.highlight ? "#fff" : "var(--text-2)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.4 }}>{perk}</span>
                  </div>
                ))}
              </div>

              <Link
                href="#signup"
                style={{
                  display: "block", textAlign: "center", borderRadius: 999,
                  padding: "12px 24px", fontSize: 14, fontWeight: 700, textDecoration: "none",
                  background: pack.highlight ? "var(--cyan)" : "var(--surface2)",
                  color: pack.highlight ? "#fff" : "var(--text)",
                  border: pack.highlight ? "none" : "1px solid var(--border)",
                }}
              >
                Get {pack.credits} credits
              </Link>
            </div>
          ))}
        </div>

        <p style={{ marginTop: 20, textAlign: "center", fontSize: 13, color: "var(--text-3)" }}>
          Start with 10 free sessions — no credit card, no commitment
        </p>
      </div>
    </section>
  );
}
