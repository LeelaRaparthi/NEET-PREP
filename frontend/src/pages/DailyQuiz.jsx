import { useNavigate } from "react-router-dom";
import { getDailyChallengeQuestions } from "../data/questions";
import { useProgress } from "../context/ProgressContext";
import { saveJSON } from "../utils/storage";
import { ACTIVE_QUIZ_KEY } from "./QuizSetup";

export default function DailyQuiz() {
  const navigate = useNavigate();
  const { isDailyCompletedToday, progress } = useProgress();

  const startDaily = () => {
    const questions = getDailyChallengeQuestions();
    if (!questions.length) return;
    const quiz = {
      id: `daily_${Date.now()}`,
      name: "Today's Challenge",
      subjectId: "mixed",
      questions,
      timeLimitSec: 8 * 60,
      isDaily: true,
      startedAt: Date.now(),
    };
    saveJSON(ACTIVE_QUIZ_KEY, quiz);
    navigate("/quiz");
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <h1 className="page-title">Today&apos;s Challenge</h1>
        <p className="page-subtitle">
          A mixed-subject daily quiz. Completing it updates your streak and awards bonus points.
        </p>

        <div className="card">
          <p style={{ marginBottom: "0.75rem" }}>
            Current streak: <strong>{progress.currentStreak} days</strong>
          </p>
          <p style={{ marginBottom: "0.75rem", color: "var(--color-ink-muted)" }}>
            +25 points for completing the daily challenge · +5 per correct answer · +10 quiz
            completion
          </p>
          {isDailyCompletedToday ? (
            <p style={{ color: "var(--color-success)", fontWeight: 600, marginBottom: "1rem" }}>
              You already completed today&apos;s challenge. Come back tomorrow!
            </p>
          ) : (
            <p style={{ marginBottom: "1rem" }}>
              {getDailyChallengeQuestions().length} questions · 8 minute timer
            </p>
          )}
          <button
            type="button"
            className="btn btn-accent btn-lg"
            onClick={startDaily}
            disabled={isDailyCompletedToday}
            style={{ width: "100%" }}
          >
            {isDailyCompletedToday ? "Completed for today" : "Start Daily Quiz"}
          </button>
        </div>
      </div>
    </div>
  );
}
