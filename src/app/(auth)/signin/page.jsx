"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("id")
      .eq("user_id", data.user.id)
      .single();

    router.push(profile ? "/practice" : "/onboarding");
  };

  return (
    <div style={pageWrap}>
      <div style={card}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={heading}>Sign in</h1>
          <p style={subtext}>Enter your email and password</p>
        </div>

        <form onSubmit={handleSignIn} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={label} htmlFor="email">Email</label>
            <input
              id="email" type="email" placeholder="you@example.com"
              value={email} onChange={(e) => setEmail(e.target.value)} required style={input}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label style={label} htmlFor="password">Password</label>
            <input
              id="password" type="password"
              value={password} onChange={(e) => setPassword(e.target.value)} required style={input}
            />
          </div>

          {error && <p style={{ fontSize: 13, color: "var(--color-brand-warm)" }}>{error}</p>}

          <button type="submit" disabled={loading} style={{ ...primaryBtn, opacity: loading ? 0.7 : 1 }}>
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <div style={{ marginTop: 20, textAlign: "center" }}>
          <span style={{ fontSize: 13, color: "var(--color-text-muted)" }}>
            Don&apos;t have an account?{" "}
            <Link href="/login" style={{ color: "var(--color-brand-cyan)", textDecoration: "none" }}>
              Sign up
            </Link>
          </span>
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
const heading = { fontSize: 24, fontWeight: 700, color: "var(--color-text)", margin: "0 0 6px" };
const subtext = { fontSize: 14, color: "var(--color-text-muted)", lineHeight: 1.6, margin: 0 };
const label = { fontSize: 13, fontWeight: 500, color: "var(--color-text)" };
const input = {
  width: "100%", padding: "10px 14px", borderRadius: 10, fontSize: 15,
  border: "0.5px solid var(--color-border)", background: "var(--color-bg)",
  color: "var(--color-text)", outline: "none", fontFamily: "inherit", boxSizing: "border-box",
};
const primaryBtn = {
  background: "var(--color-brand-cyan)", color: "#fff", borderRadius: 999,
  padding: "11px 24px", fontSize: 15, fontWeight: 600, border: "none",
  cursor: "pointer", fontFamily: "inherit", width: "100%",
};
