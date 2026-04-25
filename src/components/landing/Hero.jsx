import DemoWidget from "./DemoWidget";

export default function Hero() {
  return (
    <section className="o-section" style={{ paddingTop: 80, paddingBottom: 80, position: "relative", overflow: "hidden", borderTop: "none" }}>
      <div className="o-glow-orb" style={{ width: 500, height: 500, background: "rgba(0,153,204,0.08)", top: -100, left: "50%", transform: "translateX(-60%)" }} />
      <div className="o-glow-orb" style={{ width: 300, height: 300, background: "rgba(109,191,0,0.06)", top: 200, right: -50 }} />

      <div className="o-page-max" style={{ position: "relative", zIndex: 1 }}>
        <div>
          <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20,
            borderBottom: "1px solid var(--border)", paddingBottom: 12, marginBottom: 12,
          }}>
            <span style={{
              fontSize: "clamp(68px, 11vw, 144px)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 1, color: "var(--text)", whiteSpace: "nowrap", flexShrink: 0,
            }}>
              SPEAK
            </span>
            <div style={{
              flex: "0 0 auto", width: "clamp(170px, 25vw, 310px)", height: "clamp(104px, 15.5vw, 190px)",
              borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img-headphones.png" alt="Student with headphones"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
            <div style={{
              flex: "0 0 auto", width: "clamp(170px, 25vw, 310px)", height: "clamp(104px, 15.5vw, 190px)",
              borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)",
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img-group.png" alt="Group speaking together"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block" }} />
            </div>
            <span style={{
              fontSize: "clamp(68px, 11vw, 144px)", fontWeight: 800,
              letterSpacing: "-0.04em", lineHeight: 1, color: "var(--cyan)", whiteSpace: "nowrap", flexShrink: 0,
            }}>
              BETTER
            </span>
          </div>
        </div>

        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          flexWrap: "wrap", gap: 12, marginTop: 28, marginBottom: 52,
          borderTop: "1px solid var(--border)", paddingTop: 22,
        }}>
          <p style={{
            fontSize: "clamp(18px, 2.6vw, 30px)", fontWeight: 700, letterSpacing: "-0.02em",
            color: "var(--text)", lineHeight: 1.2, textAlign: "left", maxWidth: "44%",
          }}>
            You know the words.<br />Your mouth won&apos;t cooperate.
          </p>
          <p style={{
            fontSize: "clamp(13px, 1.3vw, 16px)", color: "var(--text-2)", lineHeight: 1.7,
            textAlign: "right", maxWidth: "44%",
          }}>
            Record yourself for 60 seconds. Get scored on grammar, vocabulary, and fluency — with exactly what to fix. No tutor. No classroom. No judgment.
          </p>
        </div>

        <DemoWidget />
        <p style={{ textAlign: "center", marginTop: 14, fontSize: 12, color: "var(--text-3)" }}>
          No microphone access required · No account needed
        </p>
      </div>
    </section>
  );
}
