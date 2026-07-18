import { useProgress } from "../context/ProgressContext";
import "./Streak.css";

export default function StreakCalendar() {
  const { progress, getCalendarDays } = useProgress();
  const days = getCalendarDays(28);

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 720 }}>
        <h1 className="page-title">Streak Calendar</h1>
        <p className="page-subtitle">
          Complete at least one quiz each day to keep your streak alive.
        </p>

        <div className="streak-hero card animate-fade-up">
          <p className="streak-current animate-streak">
            Current Streak: {progress.currentStreak} Days
          </p>
          <p>Longest streak: {progress.longestStreak} days</p>
          <p className="muted" style={{ marginTop: "0.5rem" }}>
            Last active: {progress.lastActiveDate || "Not yet"}
          </p>
        </div>

        <div className="streak-grid">
          {days.map((d) => (
            <div
              key={d.date}
              className={`streak-day ${d.active ? "active" : ""} ${d.isToday ? "today" : ""}`}
            >
              <span className="day-label">{d.label}</span>
              <span className="day-num">{d.dayNum}</span>
              <span className="day-status" aria-hidden="true">
                {d.isToday && !d.active ? "◆" : d.active ? "✓" : "○"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
