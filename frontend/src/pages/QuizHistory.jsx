import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { formatDuration, formatPercent } from "../utils/storage";

export default function QuizHistory() {
  const { progress } = useProgress();
  const history = progress.quizHistory;

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">My Performance</h1>
        <p className="page-subtitle">Quiz history and scores. Click a row for detailed analysis.</p>

        {history.length === 0 ? (
          <div className="card">
            <p>No quizzes yet.</p>
            <Link to="/quiz-setup" className="btn btn-primary" style={{ marginTop: "1rem" }}>
              Take your first quiz
            </Link>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: "auto" }}>
            <table className="history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Quiz</th>
                  <th>Subject</th>
                  <th>Score</th>
                  <th>Accuracy</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {history.map((q) => (
                  <tr key={q.id}>
                    <td>
                      <Link to={`/result/${q.id}`}>
                        {new Date(q.date).toLocaleDateString("en-IN")}
                      </Link>
                    </td>
                    <td>
                      <Link to={`/result/${q.id}`}>{q.name}</Link>
                    </td>
                    <td style={{ textTransform: "capitalize" }}>{q.subjectId}</td>
                    <td>
                      {q.score}/{q.total}
                    </td>
                    <td>{formatPercent(q.accuracy)}</td>
                    <td>{formatDuration(q.timeTaken || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <style>{`
        .history-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
        .history-table th, .history-table td { padding: 0.85rem 1rem; text-align: left; border-bottom: 1px solid var(--color-border); }
        .history-table th { background: var(--color-surface); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.03em; color: var(--color-ink-muted); }
        .history-table a { color: var(--color-brand); font-weight: 600; }
        .history-table tr:hover td { background: rgba(13,115,119,0.04); }
      `}</style>
    </div>
  );
}
