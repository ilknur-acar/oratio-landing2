export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "28px 0" }}>
      <div className="o-page-max" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontWeight: 800, fontSize: 16, color: "var(--cyan)" }}>Oratio</span>
        <div style={{ display: "flex", gap: 24 }}>
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" style={{ fontSize: 13, color: "var(--text-3)", textDecoration: "none" }}>{l}</a>
          ))}
        </div>
        <span style={{ fontSize: 12, color: "var(--text-3)" }}>© 2026 Oratio</span>
      </div>
    </footer>
  );
}
