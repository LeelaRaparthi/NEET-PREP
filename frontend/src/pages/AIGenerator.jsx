import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { subjects, getSubject, getClass, getChapter } from "../data/subjects";
import { pickQuestions } from "../data/questions";
import { saveJSON } from "../utils/storage";
import { ACTIVE_QUIZ_KEY } from "./QuizSetup";

/**
 * Modular AI question generator UI.
 * Currently serves sample/filtered questions from the local bank.
 * Later: swap generateQuestions() to call an AI API via env-configured key.
 */
async function generateQuestions(config) {
  // Placeholder for future AI API integration:
  // const apiKey = import.meta.env.VITE_AI_API_KEY;
  // const res = await fetch(...);
  await new Promise((r) => setTimeout(r, 600));
  return pickQuestions(
    {
      subjectId: config.subjectId,
      classId: config.classId || undefined,
      chapterId: config.chapterId || undefined,
      topicId: config.topicId || undefined,
      difficulty: config.difficulty || undefined,
    },
    config.count
  );
}

export default function AIGenerator() {
  const navigate = useNavigate();
  const [subjectId, setSubjectId] = useState("biology");
  const [classId, setClassId] = useState("");
  const [chapterId, setChapterId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subject = getSubject(subjectId);
  const classes = subject?.classes || [];
  const selectedClass = classId ? getClass(subjectId, classId) : null;
  const chapters = selectedClass?.chapters || [];
  const selectedChapter = chapterId ? getChapter(subjectId, classId, chapterId) : null;
  const topics = selectedChapter?.topics || [];

  const handleGenerate = async () => {
    setError("");
    setLoading(true);
    try {
      const questions = await generateQuestions({
        subjectId,
        classId,
        chapterId,
        topicId,
        difficulty,
        count,
      });
      if (!questions.length) {
        setError("No sample questions match. Try broader filters. (AI API not connected yet.)");
        return;
      }
      saveJSON(ACTIVE_QUIZ_KEY, {
        id: `ai_${Date.now()}`,
        name: "AI Practice Quiz",
        subjectId,
        questions,
        timeLimitSec: count * 60,
        isDaily: false,
        startedAt: Date.now(),
      });
      navigate("/quiz");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <h1 className="page-title">AI Question Generator</h1>
        <p className="page-subtitle">
          Choose topic settings and generate a practice set. Right now this uses the sample
          question bank. The module is ready for an AI API key via environment variables.
        </p>

        <div className="card">
          <div className="form-group">
            <label>Subject</label>
            <select
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setClassId("");
                setChapterId("");
                setTopicId("");
              }}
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
              value={classId}
              onChange={(e) => {
                setClassId(e.target.value);
                setChapterId("");
                setTopicId("");
              }}
            >
              <option value="">Any</option>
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
              value={chapterId}
              onChange={(e) => {
                setChapterId(e.target.value);
                setTopicId("");
              }}
              disabled={!classId}
            >
              <option value="">Any</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Topic</label>
            <select value={topicId} onChange={(e) => setTopicId(e.target.value)} disabled={!chapterId}>
              <option value="">Any</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid-2">
            <div className="form-group">
              <label>Difficulty</label>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                <option value="">Any</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
            <div className="form-group">
              <label>Number of questions</label>
              <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
                {[5, 10, 15].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {error && <p className="form-error">{error}</p>}
          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ width: "100%" }}
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? "Generating…" : "Generate Questions"}
          </button>
          <p className="form-hint" style={{ marginTop: "0.75rem" }}>
            Set <code>VITE_AI_API_KEY</code> in a <code>.env</code> file when you connect a real AI
            provider. Never hardcode API keys in source code.
          </p>
        </div>
      </div>
    </div>
  );
}
