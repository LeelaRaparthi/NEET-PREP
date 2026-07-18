import { useState } from "react";
import { QUESTIONS } from "../data/questions";
import { subjects } from "../data/subjects";
import { loadJSON, saveJSON } from "../utils/storage";

const ADMIN_Q_KEY = "neet_master_admin_questions";

export default function Admin() {
  const [tab, setTab] = useState("questions");
  const [extra, setExtra] = useState(() => loadJSON(ADMIN_Q_KEY, []));
  const [form, setForm] = useState({
    text: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctIndex: 0,
    explanation: "",
    subjectId: "biology",
    classId: "",
    chapterId: "",
    topicId: "",
    difficulty: "Easy",
    category: "practice",
    year: "",
  });
  const [message, setMessage] = useState("");

  const subject = subjects.find((s) => s.id === form.subjectId);
  const classes = subject?.classes || [];
  const cls = classes.find((c) => c.id === form.classId);
  const chapters = cls?.chapters || [];
  const chapter = chapters.find((c) => c.id === form.chapterId);
  const topics = chapter?.topics || [];

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const addQuestion = (e) => {
    e.preventDefault();
    if (!form.text.trim()) return;
    const q = {
      id: `admin_${Date.now()}`,
      text: form.text,
      options: [form.optionA, form.optionB, form.optionC, form.optionD],
      correctIndex: Number(form.correctIndex),
      explanation: form.explanation,
      subjectId: form.subjectId,
      classId: form.classId,
      chapterId: form.chapterId,
      topicId: form.topicId,
      difficulty: form.difficulty,
      category: form.category,
      year: form.year ? Number(form.year) : null,
    };
    const next = [q, ...extra];
    setExtra(next);
    saveJSON(ADMIN_Q_KEY, next);
    setMessage("Question saved locally (demo admin). Backend will persist to MySQL later.");
    setForm((f) => ({
      ...f,
      text: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      explanation: "",
    }));
  };

  const remove = (id) => {
    const next = extra.filter((q) => q.id !== id);
    setExtra(next);
    saveJSON(ADMIN_Q_KEY, next);
  };

  const users = loadJSON("neet_master_users", []).map((u) => ({
    name: u.name,
    email: u.email,
    role: u.role,
  }));

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="page-subtitle">
          Manage sample content locally. Full CRUD will connect to Spring Boot + MySQL next.
        </p>

        <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
          {["questions", "users", "stats"].map((t) => (
            <button
              key={t}
              type="button"
              className={`btn btn-sm ${tab === t ? "btn-primary" : "btn-ghost"}`}
              onClick={() => setTab(t)}
            >
              {t === "questions" ? "Questions" : t === "users" ? "Users" : "Statistics"}
            </button>
          ))}
        </div>

        {tab === "questions" && (
          <>
            <form className="card" onSubmit={addQuestion} style={{ marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>Add question</h2>
              <div className="form-group">
                <label>Question text</label>
                <textarea rows={3} value={form.text} onChange={update("text")} required />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Option A</label>
                  <input value={form.optionA} onChange={update("optionA")} required />
                </div>
                <div className="form-group">
                  <label>Option B</label>
                  <input value={form.optionB} onChange={update("optionB")} required />
                </div>
                <div className="form-group">
                  <label>Option C</label>
                  <input value={form.optionC} onChange={update("optionC")} required />
                </div>
                <div className="form-group">
                  <label>Option D</label>
                  <input value={form.optionD} onChange={update("optionD")} required />
                </div>
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Correct answer</label>
                  <select value={form.correctIndex} onChange={update("correctIndex")}>
                    <option value={0}>A</option>
                    <option value={1}>B</option>
                    <option value={2}>C</option>
                    <option value={3}>D</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Difficulty</label>
                  <select value={form.difficulty} onChange={update("difficulty")}>
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Explanation</label>
                <textarea rows={2} value={form.explanation} onChange={update("explanation")} />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label>Subject</label>
                  <select
                    value={form.subjectId}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        subjectId: e.target.value,
                        classId: "",
                        chapterId: "",
                        topicId: "",
                      }))
                    }
                  >
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Class</label>
                  <select
                    value={form.classId}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, classId: e.target.value, chapterId: "", topicId: "" }))
                    }
                  >
                    <option value="">Select</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Chapter</label>
                  <select
                    value={form.chapterId}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, chapterId: e.target.value, topicId: "" }))
                    }
                  >
                    <option value="">Select</option>
                    {chapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        {ch.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Topic</label>
                  <select value={form.topicId} onChange={update("topicId")}>
                    <option value="">Select</option>
                    {topics.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={form.category} onChange={update("category")}>
                    <option value="practice">Practice</option>
                    <option value="previous_neet">Previous NEET</option>
                    <option value="ncert_line">NCERT Line</option>
                    <option value="ai_generated">AI Generated</option>
                    <option value="daily_challenge">Daily Challenge</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Year (if previous NEET)</label>
                  <input value={form.year} onChange={update("year")} placeholder="e.g. 2024" />
                </div>
              </div>
              {message && <p style={{ color: "var(--color-success)", marginBottom: "0.75rem" }}>{message}</p>}
              <button type="submit" className="btn btn-primary">
                Add question
              </button>
            </form>

            <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>
              Sample bank: {QUESTIONS.length} · Admin-added: {extra.length}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              {extra.map((q) => (
                <div key={q.id} className="card" style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <div>
                    <p style={{ fontWeight: 600 }}>{q.text}</p>
                    <p className="muted" style={{ fontSize: "0.85rem" }}>
                      {q.subjectId} · {q.difficulty} · {q.category}
                    </p>
                  </div>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => remove(q.id)}>
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "users" && (
          <div className="card" style={{ padding: 0, overflow: "auto" }}>
            <table className="lb-table" style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ padding: "0.85rem", textAlign: "left" }}>Name</th>
                  <th style={{ padding: "0.85rem", textAlign: "left" }}>Email</th>
                  <th style={{ padding: "0.85rem", textAlign: "left" }}>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ padding: "1rem" }}>
                      No registered users yet.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.email}>
                      <td style={{ padding: "0.85rem" }}>{u.name}</td>
                      <td style={{ padding: "0.85rem" }}>{u.email}</td>
                      <td style={{ padding: "0.85rem" }}>{u.role}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {tab === "stats" && (
          <div className="grid-3">
            <div className="card">
              <p className="stat-label">Questions in sample bank</p>
              <p className="stat-value">{QUESTIONS.length}</p>
            </div>
            <div className="card">
              <p className="stat-label">Admin-added questions</p>
              <p className="stat-value">{extra.length}</p>
            </div>
            <div className="card">
              <p className="stat-label">Registered users</p>
              <p className="stat-value">{users.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
