import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { filterQuestions, pickQuestions } from "../data/questions";
import { subjects } from "../data/subjects";
import { saveJSON } from "../utils/storage";
import { ACTIVE_QUIZ_KEY } from "./QuizSetup";

export default function NCERTMaster() {
  const [subjectId, setSubjectId] = useState("biology");
  const [expanded, setExpanded] = useState(null);
  const navigate = useNavigate();

  const list = useMemo(
    () => filterQuestions({ category: "ncert_line", subjectId }),
    [subjectId]
  );

  const practiceAll = () => {
    const all = pickQuestions({ category: "ncert_line" }, 20);
    if (!all.length) return;
    saveJSON(ACTIVE_QUIZ_KEY, {
      id: `ncert_${Date.now()}`,
      name: "NCERT Line Master",
      subjectId: "mixed",
      questions: all,
      timeLimitSec: 15 * 60,
      isDaily: false,
      startedAt: Date.now(),
    });
    navigate("/quiz");
  };

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">NCERT Line Master</h1>
        <p className="page-subtitle">
          Practice questions built around important educational concepts. Content is
          original demo material — not copied from copyrighted textbooks.
        </p>

        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.25rem" }}>
          <button type="button" className="btn btn-accent" onClick={practiceAll}>
            Practice All Important NCERT Concepts
          </button>
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            style={{ padding: "0.55rem 0.75rem", borderRadius: "8px", border: "1.5px solid var(--color-border)" }}
          >
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          {list.map((q) => (
            <article key={q.id} className="card">
              {q.concept && (
                <p
                  style={{
                    background: "var(--color-surface)",
                    padding: "0.65rem 0.85rem",
                    borderRadius: "8px",
                    marginBottom: "0.75rem",
                    fontSize: "0.92rem",
                  }}
                >
                  <strong>Important concept:</strong> {q.concept}
                </p>
              )}
              <h3 style={{ fontSize: "1.05rem", fontFamily: "var(--font-body)", marginBottom: "0.65rem" }}>
                {q.text}
              </h3>
              <ul style={{ marginBottom: "0.65rem" }}>
                {q.options.map((o, i) => (
                  <li key={o}>
                    {String.fromCharCode(65 + i)}. {o}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setExpanded(expanded === q.id ? null : q.id)}
              >
                {expanded === q.id ? "Hide" : "Show answer"}
              </button>
              {expanded === q.id && (
                <div style={{ marginTop: "0.75rem" }}>
                  <p>
                    <strong>Answer:</strong> {q.options[q.correctIndex]}
                  </p>
                  <p style={{ color: "var(--color-ink-muted)" }}>{q.explanation}</p>
                  <Link
                    to={`/quiz-setup?subject=${q.subjectId}&class=${q.classId}&chapter=${q.chapterId}&topic=${q.topicId}`}
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: "0.65rem" }}
                  >
                    Practice this topic
                  </Link>
                </div>
              )}
            </article>
          ))}
          {list.length === 0 && <p className="muted">No NCERT-line questions for this subject yet.</p>}
        </div>
      </div>
    </div>
  );
}
