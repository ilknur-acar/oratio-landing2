"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav
      className={scrolled ? "o-nav-scrolled" : ""}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, transition: "background 0.25s, border-color 0.25s" }}
    >
      <div className="o-page-max" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 62 }}>
        <a href="#" style={{ fontWeight: 800, fontSize: 19, color: "var(--cyan)", textDecoration: "none", letterSpacing: "-0.02em" }}>
          Oratio
        </a>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--text-2)">
              <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
            </svg>
            <button
              className={`o-dark-toggle${dark ? " on" : ""}`}
              onClick={() => setDark((d) => !d)}
              aria-label="Toggle dark mode"
            />
          </div>
          <Link href="/login" style={{ fontSize: 14, fontWeight: 500, color: "var(--text-2)", textDecoration: "none", padding: "8px 14px" }}>
            Sign in
          </Link>
          <Link href="#signup" style={{
            background: "var(--cyan)", color: "#fff", borderRadius: 999,
            padding: "9px 20px", fontSize: 14, fontWeight: 700, textDecoration: "none",
          }}>
            Get started
          </Link>
        </div>
      </div>
    </nav>
  );
}
