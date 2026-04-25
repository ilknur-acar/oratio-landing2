"use client";

import Link from "next/link";
import { useTheme } from "@/components/theme-provider";

export default function AppHeader() {
  const { dark, toggle } = useTheme();

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50,
      borderBottom: "0.5px solid var(--color-border)",
      background: "var(--color-surface)",
    }}>
      <div style={{
        maxWidth: 512, margin: "0 auto", padding: "0 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 52,
      }}>
        <Link href="/" style={{
          fontWeight: 800, fontSize: 17, color: "var(--color-brand-cyan)",
          textDecoration: "none", letterSpacing: "-0.02em",
          fontFamily: "var(--font-jakarta), sans-serif",
        }}>
          Oratio
        </Link>

        {/* Dark mode toggle */}
        <button
          onClick={toggle}
          aria-label="Toggle dark mode"
          style={{
            width: 38, height: 21, borderRadius: 999, cursor: "pointer",
            position: "relative", border: "none", transition: "background 0.2s",
            background: dark ? "var(--color-brand-cyan)" : "var(--color-border)",
            flexShrink: 0,
          }}
        >
          <span style={{
            display: "block", width: 15, height: 15, borderRadius: "50%",
            background: "#fff", position: "absolute", top: 3,
            transition: "transform 0.2s",
            transform: dark ? "translateX(20px)" : "translateX(3px)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.25)",
          }} />
        </button>
      </div>
    </header>
  );
}
