// Feedback category card — color is tied to category per DESIGN.md

const CATEGORY_COLORS = {
  Grammar:    "var(--color-brand-cyan)",
  Vocabulary: "var(--color-brand-lime)",
  Fluency:    "var(--color-brand-warm)",
};

export default function FeedbackCard({ category, score, comment, example }) {
  const color = CATEGORY_COLORS[category] ?? "var(--color-brand-cyan)";

  return (
    <div style={{
      background: "var(--color-surface)",
      border: "0.5px solid var(--color-border)",
      borderRadius: 10,
      padding: "16px",
      display: "flex",
      flexDirection: "column",
      gap: 8,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{
          fontSize: 10, fontWeight: 500, textTransform: "uppercase",
          letterSpacing: "0.08em", color: "var(--color-text-muted)",
        }}>
          {category}
        </span>
        <span style={{
          fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em",
          color, lineHeight: 1,
        }}>
          {score}
        </span>
      </div>

      {/* Score bar */}
      <div style={{ height: 5, borderRadius: 3, background: "var(--color-border)", overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 3, background: color,
          width: `${score ?? 0}%`, transition: "width 600ms ease-out",
        }} />
      </div>

      <p style={{ fontSize: 14, color: "var(--color-text)", lineHeight: 1.6, margin: 0 }}>
        {comment}
      </p>
      {example && (
        <p style={{ fontSize: 13, color: "var(--color-text-muted)", fontStyle: "italic", lineHeight: 1.5, margin: 0 }}>
          &ldquo;{example}&rdquo;
        </p>
      )}
    </div>
  );
}
