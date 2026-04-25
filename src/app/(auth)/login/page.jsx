"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleMagicLink = async (e) => {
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

  if (sent) {
    return (
      <div style={pageWrap}>
        <div style={card}>
          <div style={{ marginBottom: 8 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(0,153,204,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <h1 style={heading}>Check your email</h1>
            <p style={subtext}>
              We sent a magic link to <strong style={{ color: "var(--color-text)" }}>{email}</strong>. Click it to sign in.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={pageWrap}>
      <div style={card}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={heading}>Sign in to Oratio</h1>
          <p style={subtext}>Enter your email to receive a magic link</p>
        </div>

        <form onSubmit={handleMagicLink} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={label} htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={input}
            />
          </div>

          {error && <p style={{ fontSize: 13, color: "var(--color-brand-warm)" }}>{error}</p>}

          <button type="submit" disabled={loading} style={{ ...primaryBtn, opacity: loading ? 0.7 : 1 }}>
            {loading ? "Sending…" : "Send magic link"}
          </button>
        </form>

        <div style={{ marginTop: 20, textAlign: "center" }}>
          <Link href="/signin" style={{ fontSize: 13, color: "var(--color-text-muted)", textDecoration: "none" }}>
            Sign in with password →
          </Link>
        </div>
      </div>
    </div>
  );
}

const pageWrap = {
  minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
};
const card = {
  width: "100%", maxWidth: 400,
  background: "var(--color-surface)", border: "0.5px solid var(--color-border)",
  borderRadius: 10, padding: "32px 28px",
};
const heading = {
  fontSize: 24, fontWeight: 700, color: "var(--color-text)", margin: "0 0 6px",
};
const subtext = {
  fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0,
};
const label = {
  fontSize: 13, fontWeight: 500, color: "var(--color-text)",
};
const input = {
  width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 15,
  border: "0.5px solid var(--color-border)", background: "var(--color-bg)",
  color: "var(--color-text)", outline: "none", fontFamily: "inherit",
  boxSizing: "border-box",
};
const primaryBtn = {
  background: "var(--color-brand-cyan)", color: "#fff", borderRadius: 999,
  padding: "11px 24px", fontSize: 15, fontWeight: 600, border: "none",
  cursor: "pointer", fontFamily: "inherit", width: "100%",
};
