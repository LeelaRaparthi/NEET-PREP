import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { filterQuestions, getPreviousYears, CATEGORY_LABELS } from "../data/questions";
import { subjects } from "../data/subjects";

export default function PreviousNEET() {
  const years = getPreviousYears();
  const [year, setYear] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [expanded, setExpanded] = useState(null);

  const list = useMemo(() => {
    return filterQuestions({
      category: "previous_neet",
      year: year ? Number(year) : undefined,
      subjectId: subjectId || undefined,
      difficulty: difficulty || undefined,
    });
  }, [year, subjectId, difficulty]);

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Previous NEET Questions</h1>
        <p className="page-subtitle">
          Previous-year style questions from 2000–2026 (AIPMT / NEET). Filter by year, subject,
          and difficulty.
        </p>

        <div className="card" style={{ marginBottom: "1.25rem" }}>
          <div className="grid-3">
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Year</label>
              <select value={year} onChange={(e) => setYear(e.target.value)}>
                <option value="">All years</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    NEET {y}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Subject</label>
              <select value={subjectId} onChange={(e) => setSubjectId(e.target.value)}>
                <option value="">All</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label>Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="">All</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>
        </div>

        <p style={{ marginBottom: "1rem", color: "var(--color-ink-muted)" }}>
          Showing {list.length} questions
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
          {list.map((q) => (
            <article key={q.id} className="card">
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "0.65rem" }}>
                <span className="tag">NEET {q.year}</span>
                <span className={`tag tag-${q.subjectId}`}>{q.subjectId}</span>
                <span className={`tag tag-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                <span className="tag">{CATEGORY_LABELS[q.category]}</span>
              </div>
              <h3 style={{ fontSize: "1.05rem", fontFamily: "var(--font-body)", marginBottom: "0.75rem" }}>
                {q.text}
              </h3>
              <ul style={{ marginBottom: "0.75rem" }}>
                {q.options.map((o, i) => (
                  <li key={o} style={{ padding: "0.2rem 0" }}>
                    {String.fromCharCode(65 + i)}. {o}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setExpanded(expanded === q.id ? null : q.id)}
              >
                {expanded === q.id ? "Hide answer" : "Show answer & explanation"}
              </button>
              {expanded === q.id && (
                <div style={{ marginTop: "0.85rem", paddingTop: "0.85rem", borderTop: "1px solid var(--color-border)" }}>
                  <p>
                    <strong>Correct:</strong> {q.options[q.correctIndex]}
                  </p>
                  <p style={{ color: "var(--color-ink-muted)", marginTop: "0.35rem" }}>{q.explanation}</p>
                  <Link
                    to={`/quiz-setup?subject=${q.subjectId}&class=${q.classId}&chapter=${q.chapterId}`}
                    className="btn btn-primary btn-sm"
                    style={{ marginTop: "0.75rem" }}
                  >
                    Practice More From This Chapter
                  </Link>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
