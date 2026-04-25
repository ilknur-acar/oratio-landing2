"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";
import { useTheme } from "@/components/theme-provider";
import ScoreChart from "@/components/score-chart";

function getWeekStart() {
  const now = new Date();
  const day = now.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function shortDate(isoString) {
  return new Date(isoString).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function avg(arr) {
  if (!arr.length) return 0;
  return Math.round(arr.reduce((s, v) => s + v, 0) / arr.length);
}

function weeklyMotivation(score) {
  if (score <= 40) return "Keep pushing — consistency is the key!";
  if (score <= 70) return "Great week! You're building a solid habit.";
  return "Outstanding week! You're on fire.";
}

function trendMessage(sessions) {
  if (sessions.length < 4) return null;
  const recent = avg(sessions.slice(0, 3).map((s) => s.score));
  const older = avg(sessions.slice(3, 6).map((s) => s.score));
  return recent >= older ? "You're improving!" : "Keep going, consistency beats perfection.";
}

const TABS = ["Overall", "Grammar", "Vocabulary", "Fluency"];

const CATEGORY_COLORS_LIGHT = {
  Overall:    "#0099CC",
  Grammar:    "#0099CC",
  Vocabulary: "#6DBF00",
  Fluency:    "#FF5733",
};
const CATEGORY_COLORS_DARK = {
  Overall:    "#00D4FF",
  Grammar:    "#00D4FF",
  Vocabulary: "#CCFF00",
  Fluency:    "#FF6B35",
};

const CATEGORY_CSS_VARS = {
  Grammar:    "var(--color-brand-cyan)",
  Vocabulary: "var(--color-brand-lime)",
  Fluency:    "var(--color-brand-warm)",
};

export default function ProgressPage() {
  const { dark } = useTheme();
  const tabColors = dark ? CATEGORY_COLORS_DARK : CATEGORY_COLORS_LIGHT;

  const [sessions, setSessions] = useState([]);
  const [weeklySessions, setWeeklySessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [activeTab, setActiveTab] = useState("Overall");

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const [{ data: last14, error: e1 }, { data: thisWeek, error: e2 }] = await Promise.all([
          supabase.from("sessions").select("created_at, feedback")
            .eq("user_id", user.id).not("feedback", "is", null)
            .order("created_at", { ascending: false }).limit(14),
          supabase.from("sessions").select("created_at, feedback")
            .eq("user_id", user.id).not("feedback", "is", null)
            .gte("created_at", getWeekStart().toISOString()),
        ]);

        if (e1 || e2) setLoadError(true);
        else { setSessions(last14 ?? []); setWeeklySessions(thisWeek ?? []); }
      } catch {
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchSessions();
  }, []);

  const chartData = [...sessions].reverse().map((s) => ({
    date: shortDate(s.created_at),
    score: activeTab === "Overall"
      ? s.feedback?.overall ?? 0
      : s.feedback?.[activeTab.toLowerCase()]?.score ?? 0,
  }));

  const weeklyOveralls = weeklySessions.map((s) => s.feedback?.overall ?? 0);
  const weeklyAvg = avg(weeklyOveralls);
  const uniqueDays = new Set(weeklySessions.map((s) => new Date(s.created_at).toLocaleDateString("en-CA"))).size;

  const grammarAvg    = avg(sessions.map((s) => s.feedback?.grammar?.score ?? 0));
  const vocabAvg      = avg(sessions.map((s) => s.feedback?.vocabulary?.score ?? 0));
  const fluencyAvg    = avg(sessions.map((s) => s.feedback?.fluency?.score ?? 0));

  const categoryScores = [
    { label: "Grammar",    score: grammarAvg },
    { label: "Vocabulary", score: vocabAvg },
    { label: "Fluency",    score: fluencyAvg },
  ];
  const strongest = [...categoryScores].sort((a, b) => b.score - a.score)[0];

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg style={{ animation: "oSpin 0.85s linear infinite" }} width="32" height="32" viewBox="0 0 30 30" fill="none">
          <circle cx="15" cy="15" r="11" stroke="var(--color-border)" strokeWidth="2.5"/>
          <path d="M15 4a11 11 0 0111 11" stroke="var(--color-brand-cyan)" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      </div>
    );
  }

  if (loadError) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
        <p style={{ fontSize: 14, color: "var(--color-text-muted)", textAlign: "center" }}>
          Couldn&apos;t load your progress. Check your connection and refresh.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "24px 16px 0", maxWidth: 512, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>

      {/* This Week */}
      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <span style={sectionLabel}>This Week</span>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 32 }}>
          <div>
            <p style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 2 }}>Avg score</p>
            <p style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--color-text)" }}>
              {weeklyAvg || "—"}
            </p>
          </div>
          <div>
            <p style={{ fontSize: 11, color: "var(--color-text-muted)", marginBottom: 2 }}>Active days</p>
            <p style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--color-text)" }}>
              {uniqueDays}<span style={{ fontSize: 22, fontWeight: 400, color: "var(--color-text-muted)" }}>/7</span>
            </p>
          </div>
        </div>
        {weeklyAvg > 0 && (
          <p style={{ fontSize: 13, color: "var(--color-text-muted)" }}>{weeklyMotivation(weeklyAvg)}</p>
        )}
      </section>

      {/* Chart */}
      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={sectionLabel}>Last 14 Sessions</span>
          {trendMessage(chartData) && (
            <span style={{ fontSize: 11, color: "var(--color-text-muted)" }}>{trendMessage(chartData)}</span>
          )}
        </div>

        {/* Tab bar */}
        <div style={{
          display: "flex", gap: 4, background: "var(--color-surface)",
          border: "0.5px solid var(--color-border)", borderRadius: 10, padding: 4,
        }}>
          {TABS.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: "6px 0", borderRadius: 7, fontSize: 12, fontWeight: 500,
              border: "none", cursor: "pointer", fontFamily: "inherit", transition: "background 0.15s, color 0.15s",
              background: activeTab === tab ? tabColors[tab] : "transparent",
              color: activeTab === tab ? "#fff" : "var(--color-text-muted)",
            }}>
              {tab}
            </button>
          ))}
        </div>

        <ScoreChart sessions={chartData} color={tabColors[activeTab]} />
      </section>

      {/* Category averages */}
      <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={sectionLabel}>Category Averages</span>
          {sessions.length > 0 && strongest?.score > 0 && (
            <span style={{ fontSize: 11, color: "var(--color-text-muted)" }}>Strongest: {strongest.label}</span>
          )}
        </div>

        {sessions.length === 0 ? (
          <p style={{ fontSize: 14, color: "var(--color-text-muted)" }}>
            Complete a session to see your averages.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {categoryScores.map(({ label, score }) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{
                    fontSize: 13,
                    fontWeight: strongest?.label === label ? 600 : 400,
                    color: strongest?.label === label ? "var(--color-text)" : "var(--color-text-muted)",
                  }}>
                    {label}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 600, color: CATEGORY_CSS_VARS[label] }}>
                    {score}
                  </span>
                </div>
                <div style={{ height: 5, borderRadius: 3, background: "var(--color-border)", overflow: "hidden" }}>
                  <div style={{
                    height: "100%", borderRadius: 3,
                    background: CATEGORY_CSS_VARS[label],
                    width: `${score}%`, transition: "width 600ms ease-out",
                  }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const sectionLabel = {
  fontSize: 10, fontWeight: 500, textTransform: "uppercase",
  letterSpacing: "0.08em", color: "var(--color-text-muted)",
};
