import { useState } from "react";
import { LEADERBOARD } from "../data/points";
import { useProgress } from "../context/ProgressContext";
import { useAuth } from "../context/AuthContext";

export default function Leaderboard() {
  const [period, setPeriod] = useState("weekly");
  const { progress } = useProgress();
  const { user } = useAuth();

  const you = {
    rank: "—",
    name: user?.name || "You",
    points: progress.points,
    questionsSolved: progress.questionsSolved,
    streak: progress.currentStreak,
    isYou: true,
  };

  const rows = [...LEADERBOARD];
  // Insert current user for demo visibility (privacy: first name only already)
  if (user && !rows.some((r) => r.name === you.name)) {
    rows.push({ ...you, rank: rows.length + 1 });
    rows.sort((a, b) => b.points - a.points);
    rows.forEach((r, i) => {
      r.rank = i + 1;
    });
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 720 }}>
        <h1 className="page-title">Leaderboard</h1>
        <p className="page-subtitle">
          Friendly competition using display names and points only — no emails or personal details.
        </p>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem" }}>
          <button
            type="button"
            className={`btn btn-sm ${period === "weekly" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setPeriod("weekly")}
          >
            Weekly
          </button>
          <button
            type="button"
            className={`btn btn-sm ${period === "monthly" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setPeriod("monthly")}
          >
            Monthly
          </button>
        </div>

        <div className="card" style={{ padding: 0, overflow: "auto" }}>
          <table className="lb-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Points</th>
                <th>Questions</th>
                <th>Streak</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className={r.isYou || r.name === user?.name ? "you" : ""}>
                  <td>{r.rank}</td>
                  <td>{r.name}</td>
                  <td>{r.points.toLocaleString("en-IN")}</td>
                  <td>{r.questionsSolved.toLocaleString("en-IN")}</td>
                  <td>{r.streak}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="form-hint" style={{ marginTop: "0.75rem" }}>
          {period === "weekly" ? "Weekly" : "Monthly"} board uses sample data for demo. Live
          rankings will come from the backend later.
        </p>
      </div>
      <style>{`
        .lb-table { width: 100%; border-collapse: collapse; }
        .lb-table th, .lb-table td { padding: 0.85rem 1rem; text-align: left; border-bottom: 1px solid var(--color-border); }
        .lb-table th { background: var(--color-surface); font-size: 0.8rem; color: var(--color-ink-muted); }
        .lb-table tr.you td { background: rgba(13,115,119,0.08); font-weight: 600; }
      `}</style>
    </div>
  );
}
