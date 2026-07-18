import { Link, useLocation, useParams } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import { formatDuration, formatPercent } from "../utils/storage";
import { getClearTopicExplanation } from "../utils/explanations";
import { subjects } from "../data/subjects";
import "./Result.css";

export default function Result() {
  const { quizId } = useParams();
  const location = useLocation();
  const { progress } = useProgress();

  const fromState = location.state?.result;
  const fromHistory = progress.quizHistory.find((q) => q.id === quizId);
  const result = fromState || fromHistory;
  const newlyEarned = location.state?.newlyEarned || [];
  const pointsGained = location.state?.pointsGained;

  if (!result) {
    return (
      <div className="page">
        <div className="container">
          <h1>Result not found</h1>
          <p className="page-subtitle">This quiz result is not available.</p>
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const accuracy = result.accuracy ?? (result.total ? (result.correct / result.total) * 100 : 0);
  const scorePct = accuracy;

  const topicMap = {};
  if (result.analysis) {
    for (const item of result.analysis) {
      const key = item.question.topicId;
      if (!topicMap[key]) topicMap[key] = { correct: 0, total: 0, topicId: key, chapterId: item.question.chapterId, subjectId: item.question.subjectId };
      topicMap[key].total += 1;
      if (item.isCorrect) topicMap[key].correct += 1;
    }
  }
  const topicList = Object.values(topicMap).map((t) => ({
    ...t,
    acc: t.total ? (t.correct / t.total) * 100 : 0,
  }));
  const strong = topicList.filter((t) => t.acc >= 70);
  const weak = topicList.filter((t) => t.acc < 60);

  const resolveName = (subjectId, chapterId, topicId) => {
    const subject = subjects.find((s) => s.id === subjectId);
    if (!subject) return topicId;
    for (const cls of subject.classes) {
      const ch = cls.chapters.find((c) => c.id === chapterId);
      if (ch) {
        const topic = ch.topics.find((t) => t.id === topicId);
        return topic?.name || topicId;
      }
    }
    return topicId;
  };

  return (
    <div className="page result-page">
      <div className="container">
        <h1 className="page-title">Quiz Results</h1>
        <p className="page-subtitle">{result.name}</p>

        <div className="result-score-hero animate-fade-up">
          <div className="score-circle">
            <span className="score-pct">{formatPercent(scorePct)}</span>
            <span className="score-label">Score</span>
          </div>
          <div className="result-stats-grid">
            <div><span>Total</span><strong>{result.total}</strong></div>
            <div><span>Correct</span><strong className="ok">{result.correct}</strong></div>
            <div><span>Wrong</span><strong className="bad">{result.wrong}</strong></div>
            <div><span>Unanswered</span><strong>{result.unanswered}</strong></div>
            <div><span>Accuracy</span><strong>{formatPercent(accuracy)}</strong></div>
            <div><span>Time</span><strong>{formatDuration(result.timeTaken || 0)}</strong></div>
          </div>
        </div>

        {pointsGained != null && (
          <p className="points-gained">+{pointsGained} points earned</p>
        )}

        {newlyEarned.length > 0 && (
          <div className="new-badges">
            {newlyEarned.map((b) => (
              <div key={b.id} className="new-badge animate-badge">
                <span aria-hidden="true">{b.icon}</span> Badge unlocked: {b.name}
              </div>
            ))}
          </div>
        )}

        <div className="result-actions">
          <Link to="/quiz-setup" className="btn btn-primary">
            Retry Quiz
          </Link>
          <Link to="/performance" className="btn btn-accent">
            Practice Weak Topics
          </Link>
          <Link to="/dashboard" className="btn btn-ghost">
            Go to Dashboard
          </Link>
        </div>

        <section className="result-section">
          <h2>Strong & weak topics</h2>
          <div className="grid-2">
            <div className="card">
              <h3>Strong</h3>
              {strong.length === 0 ? (
                <p className="muted">Keep practicing to build strengths.</p>
              ) : (
                <ul>
                  {strong.map((t) => (
                    <li key={t.topicId}>
                      {resolveName(t.subjectId, t.chapterId, t.topicId)} — {Math.round(t.acc)}%
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="card">
              <h3>Weak / Recommended</h3>
              {weak.length === 0 ? (
                <p className="muted">No weak topics in this quiz. Great job!</p>
              ) : (
                <ul>
                  {weak.map((t) => (
                    <li key={t.topicId}>
                      Practice {resolveName(t.subjectId, t.chapterId, t.topicId)} — {Math.round(t.acc)}%
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {result.analysis && (
          <section className="result-section">
            <h2>Question analysis</h2>
            <div className="analysis-list">
              {result.analysis.map((item, i) => {
                const topicHelp = !item.isCorrect
                  ? getClearTopicExplanation(item.question)
                  : null;
                return (
                  <article
                    key={item.question.id}
                    className={`analysis-item ${
                      item.isCorrect ? "correct" : item.unanswered ? "skip" : "wrong"
                    }`}
                  >
                    <h3>
                      Q{i + 1}. {item.question.text}
                    </h3>
                    <p>
                      Your answer:{" "}
                      <strong>
                        {item.unanswered
                          ? "Not answered"
                          : item.question.options[item.selectedIndex]}
                      </strong>
                    </p>
                    <p>
                      Correct answer:{" "}
                      <strong>
                        {item.question.options[item.question.correctIndex]}
                      </strong>
                    </p>
                    {item.isCorrect ? (
                      <p className="explanation">{item.question.explanation}</p>
                    ) : (
                      <div className="topic-explain-box">
                        <p className="topic-explain-label">{topicHelp.title}</p>
                        <p className="topic-explain-meta">{topicHelp.subtitle}</p>
                        <p className="topic-explain-body">{topicHelp.body}</p>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
