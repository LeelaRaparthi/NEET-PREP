import { Link } from "react-router-dom";
import { useProgress } from "../context/ProgressContext";
import ProgressBar from "../components/common/ProgressBar";
import { subjects } from "../data/subjects";

export default function Performance() {
  const { progress, overallAccuracy, weakTopics } = useProgress();
  const history = [...progress.quizHistory].reverse();

  const last7 = history.slice(-7);
  const maxSolved = Math.max(1, ...last7.map((h) => h.total - (h.unanswered || 0)));

  const subjectBars = subjects.map((s) => {
    const st = progress.subjectStats[s.id] || { attempted: 0, correct: 0 };
    const acc = st.attempted ? Math.round((st.correct / st.attempted) * 100) : 0;
    return { ...s, attempted: st.attempted, acc };
  });

  const resolveTopic = (t) => {
    const subject = subjects.find((s) => s.id === t.subjectId);
    if (!subject) return t.topicId;
    for (const cls of subject.classes) {
      const ch = cls.chapters.find((c) => c.id === t.chapterId);
      if (ch) {
        const topic = ch.topics.find((tp) => tp.id === t.topicId);
        return `${topic?.name || t.topicId} (${ch.name})`;
      }
    }
    return t.topicId;
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Performance Analysis</h1>
        <p className="page-subtitle">
          Overall accuracy: <strong>{overallAccuracy}%</strong> ·{" "}
          {progress.questionsSolved} questions solved
        </p>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Subject performance</h2>
          <div className="grid-3">
            {subjectBars.map((s) => (
              <div key={s.id} className="card">
                <h3 style={{ marginBottom: "0.5rem" }}>{s.name}</h3>
                <p style={{ color: "var(--color-ink-muted)", marginBottom: "0.75rem", fontSize: "0.9rem" }}>
                  {s.attempted} attempted
                </p>
                <ProgressBar value={s.acc} variant={s.color} label="Accuracy" />
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Accuracy over time</h2>
          <div className="card">
            {last7.length === 0 ? (
              <p className="muted">Complete quizzes to see your accuracy trend.</p>
            ) : (
              <div className="chart-bars">
                {last7.map((h) => (
                  <div key={h.id} className="chart-col" title={`${Math.round(h.accuracy)}%`}>
                    <div
                      className="chart-bar"
                      style={{ height: `${Math.max(8, h.accuracy)}%` }}
                    />
                    <span>{Math.round(h.accuracy)}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Questions per recent quiz</h2>
          <div className="card">
            {last7.length === 0 ? (
              <p className="muted">No data yet.</p>
            ) : (
              <div className="chart-bars">
                {last7.map((h) => {
                  const solved = h.total - (h.unanswered || 0);
                  return (
                    <div key={h.id} className="chart-col">
                      <div
                        className="chart-bar alt"
                        style={{ height: `${(solved / maxSolved) * 100}%` }}
                      />
                      <span>{solved}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Weak topics</h2>
          {weakTopics.length === 0 ? (
            <p className="muted">No weak topics identified yet (need accuracy below 60% with 2+ attempts).</p>
          ) : (
            <ul className="card" style={{ padding: 0 }}>
              {weakTopics.map((t) => (
                <li
                  key={`${t.chapterId}-${t.topicId}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0.9rem 1.1rem",
                    borderBottom: "1px solid var(--color-border)",
                  }}
                >
                  <span>
                    You should practice <strong>{resolveTopic(t)}</strong> because your accuracy
                    is {t.accuracy}%.
                  </span>
                  <Link
                    to={`/quiz-setup?subject=${t.subjectId}&chapter=${t.chapterId}&topic=${t.topicId}`}
                    className="btn btn-sm btn-primary"
                  >
                    Practice
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <style>{`
        .chart-bars { display: flex; align-items: flex-end; gap: 0.75rem; height: 160px; padding-top: 0.5rem; }
        .chart-col { flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%; justify-content: flex-end; gap: 0.35rem; }
        .chart-bar { width: 100%; max-width: 48px; background: linear-gradient(180deg, var(--color-brand-light), var(--color-brand)); border-radius: 6px 6px 2px 2px; min-height: 4px; }
        .chart-bar.alt { background: linear-gradient(180deg, var(--color-accent), #c45f24); }
        .chart-col span { font-size: 0.75rem; color: var(--color-ink-muted); }
      `}</style>
    </div>
  );
}
