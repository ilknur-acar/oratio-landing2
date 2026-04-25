"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  {
    href: "/practice",
    label: "Practice",
    icon: (active) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
        fill={active ? "var(--color-brand-cyan)" : "var(--color-text-muted)"}>
        <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4zm-1 17.93V21h2v-2.07A8.001 8.001 0 0 0 20 11h-2a6 6 0 0 1-12 0H4a8.001 8.001 0 0 0 7 7.93z" />
      </svg>
    ),
  },
  {
    href: "/progress",
    label: "Progress",
    icon: (active) => (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
        fill="none"
        stroke={active ? "var(--color-brand-cyan)" : "var(--color-text-muted)"}
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      borderTop: "0.5px solid var(--color-border)",
      background: "var(--color-surface)",
    }}>
      <div style={{ display: "flex", maxWidth: 512, margin: "0 auto" }}>
        {LINKS.map(({ href, label, icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              style={{
                flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                gap: 4, padding: "10px 0", textDecoration: "none",
                fontSize: 11, fontWeight: 500,
                color: active ? "var(--color-brand-cyan)" : "var(--color-text-muted)",
              }}
            >
              {icon(active)}
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
