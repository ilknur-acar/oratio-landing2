"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase";

export default function FinalCTA() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });

    if (authError) {
      setError(authError.message);
    } else {
      setSent(true);
    }
    setLoading(false);
  };

  return (
    <section id="signup" className="o-section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="o-glow-orb" style={{ width: 600, height: 600, background: "rgba(0,153,204,0.07)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
      <div className="o-page-max" style={{ position: "relative", zIndex: 1, maxWidth: 600, textAlign: "center" }}>
        <div className="o-overline" style={{ marginBottom: 20, justifyContent: "center" }}>Don&apos;t wait</div>
        <h2 style={{
          fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 800, letterSpacing: "-0.03em",
          lineHeight: 1.1, color: "var(--text)", marginBottom: 16,
        }}>
          Every week without feedback<br />
          <span style={{ color: "var(--cyan)" }}>is a week of the same mistakes.</span>
        </h2>
        <p style={{ fontSize: 16, color: "var(--text-2)", lineHeight: 1.65, marginBottom: 36 }}>
          Start with 10 free sessions. No credit card. No commitment. Just your voice.
        </p>

        {sent ? (
          <div style={{
            background: "var(--cyan-dim)", border: "1px solid var(--cyan)", borderRadius: 14,
            padding: "18px 24px", color: "var(--cyan)", fontWeight: 700, fontSize: 15,
          }}>
            Check your inbox — we sent a magic link to {email}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: "1 1 220px", padding: "13px 18px", borderRadius: 999,
                border: "1px solid var(--border)", fontSize: 15, fontFamily: "inherit",
                background: "var(--surface)", color: "var(--text)", outline: "none", minWidth: 0,
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "var(--cyan)", color: "#fff", borderRadius: 999,
                padding: "13px 28px", fontSize: 15, fontWeight: 700,
                border: "none", cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "inherit", whiteSpace: "nowrap", opacity: loading ? 0.7 : 1,
              }}
            >
              {loading ? "Sending…" : "Start improving now"}
            </button>
          </form>
        )}

        {error && (
          <p style={{ marginTop: 12, fontSize: 13, color: "var(--warm)" }}>{error}</p>
        )}

        <p style={{ marginTop: 16, fontSize: 12, color: "var(--text-3)" }}>
          We&apos;ll email you a magic link — no password needed
        </p>
      </div>
    </section>
  );
}
