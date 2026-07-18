import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { subjects, getSubject, getClass, getChapter, getTopic, getSyllabusStats } from "../data/subjects";
import { filterQuestions, buildQuizPool, CATEGORY_LABELS, getBankStats, countAvailableQuestions, QUESTIONS_PER_TOPIC } from "../data/questions";
import { saveJSON } from "../utils/storage";

export const ACTIVE_QUIZ_KEY = "neet_master_active_quiz";

export default function QuizSetup() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const bank = getBankStats();
  const syllabus = getSyllabusStats();

  const [subjectId, setSubjectId] = useState(params.get("subject") || "biology");
  const [classId, setClassId] = useState(params.get("class") || "");
  const [chapterId, setChapterId] = useState(params.get("chapter") || "");
  const [topicId, setTopicId] = useState(params.get("topic") || "");
  const [difficulty, setDifficulty] = useState("Mixed");
  const [category, setCategory] = useState("");
  const [includePreviousNeet, setIncludePreviousNeet] = useState(true);
  const [count, setCount] = useState(params.get("topic") ? QUESTIONS_PER_TOPIC : 10);
  const [minutes, setMinutes] = useState(15);
  const [error, setError] = useState("");

  const subject = getSubject(subjectId);
  const classes = subject?.classes || [];
  const selectedClass = classId ? getClass(subjectId, classId) : null;
  const chapters = selectedClass?.chapters || [];
  const selectedChapter = chapterId ? getChapter(subjectId, classId, chapterId) : null;
  const topics = selectedChapter?.topics || [];

  const available = useMemo(() => {
    const base = {
      subjectId,
      classId: classId || undefined,
      chapterId: chapterId || undefined,
      topicId: topicId || undefined,
      category: category || undefined,
      difficulty: difficulty !== "Mixed" ? difficulty : undefined,
    };
    if (topicId || chapterId) {
      let list = filterQuestions(base);
      if (!category && !includePreviousNeet) {
        list = list.filter((q) => q.category !== "previous_neet");
      }
      return list.length;
    }
    return countAvailableQuestions(base);
  }, [subjectId, classId, chapterId, topicId, difficulty, category, includePreviousNeet]);

  const previousNeetInFilter = useMemo(() => {
    return filterQuestions({
      subjectId,
      classId: classId || undefined,
      chapterId: chapterId || undefined,
      topicId: topicId || undefined,
      category: "previous_neet",
      difficulty: difficulty !== "Mixed" ? difficulty : undefined,
    }).length;
  }, [subjectId, classId, chapterId, topicId, difficulty]);

  const onSubjectChange = (id) => {
    setSubjectId(id);
    setClassId("");
    setChapterId("");
    setTopicId("");
  };

  const onClassChange = (id) => {
    setClassId(id);
    setChapterId("");
    setTopicId("");
  };

  const onChapterChange = (id) => {
    setChapterId(id);
    setTopicId("");
  };

  const startQuiz = () => {
    setError("");
    const questions = buildQuizPool({
      subjectId,
      classId: classId || undefined,
      chapterId: chapterId || undefined,
      topicId: topicId || undefined,
      difficulty,
      category: category || undefined,
      includePreviousNeet: category ? category === "previous_neet" || includePreviousNeet : includePreviousNeet,
      count,
    });

    if (questions.length === 0) {
      setError("No questions match these filters. Try a broader chapter or All difficulties.");
      return;
    }

    const topic = topicId ? getTopic(subjectId, classId, chapterId, topicId) : null;
    const chapter = chapterId ? getChapter(subjectId, classId, chapterId) : null;

    const nameParts = [
      subject?.name,
      chapter?.name || selectedClass?.name,
      topic?.name,
      difficulty === "Mixed" ? "Mixed difficulty" : difficulty || null,
    ].filter(Boolean);

    const quiz = {
      id: `active_${Date.now()}`,
      name: nameParts.join(" · ") || "Practice Quiz",
      subjectId,
      classId,
      chapterId,
      topicId,
      difficulty,
      category,
      includePreviousNeet,
      questions,
      timeLimitSec: minutes * 60,
      isDaily: false,
      startedAt: Date.now(),
    };

    saveJSON(ACTIVE_QUIZ_KEY, quiz);
    navigate("/quiz");
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 640 }}>
        <h1 className="page-title">Quiz Setup</h1>
        <p className="page-subtitle">
          Full NCERT Class 11 & 12 ({syllabus.chapters} chapters · {syllabus.topics} topics) ·{" "}
          {QUESTIONS_PER_TOPIC} questions per topic · {bank.total.toLocaleString()} total in bank
        </p>

        <div className="card">
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <select id="subject" value={subjectId} onChange={(e) => onSubjectChange(e.target.value)}>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="class">Class</label>
            <select id="class" value={classId} onChange={(e) => onClassChange(e.target.value)}>
              <option value="">All</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.chapters.length} lessons)
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="chapter">Lesson (NCERT chapter)</label>
            <select
              id="chapter"
              value={chapterId}
              onChange={(e) => onChapterChange(e.target.value)}
              disabled={!classId}
            >
              <option value="">All chapters</option>
              {chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {ch.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="topic">Topic</label>
            <select
              id="topic"
              value={topicId}
              onChange={(e) => setTopicId(e.target.value)}
              disabled={!chapterId}
            >
              <option value="">All topics</option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="difficulty">Difficulty</label>
            <select
              id="difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="Mixed">Mixed (Easy + Medium + Hard)</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="category">Question type</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All types (recommended)</option>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <label
            style={{
              display: "flex",
              gap: "0.65rem",
              alignItems: "flex-start",
              marginBottom: "1.15rem",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={includePreviousNeet}
              onChange={(e) => setIncludePreviousNeet(e.target.checked)}
              style={{ marginTop: "0.2rem" }}
            />
            <span>
              <strong>Merge previous years NEET questions</strong>
              <span className="form-hint" style={{ display: "block" }}>
                About 1/3 of the quiz will be previous-NEET style when available (
                {previousNeetInFilter} match your filters).
              </span>
            </span>
          </label>

          <div className="grid-2">
            <div className="form-group">
              <label htmlFor="count">Number of questions</label>
              <select
                id="count"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                {[5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="minutes">Timer (minutes)</label>
              <select
                id="minutes"
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
              >
                {[5, 10, 15, 20, 30, 45, 60].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="form-hint" style={{ marginBottom: "1rem" }}>
            Matching questions: <strong>{available}</strong>
            {includePreviousNeet && !category && (
              <> · includes previous NEET where available</>
            )}
          </p>

          {error && (
            <p className="form-error" style={{ marginBottom: "1rem" }}>
              {error}
            </p>
          )}

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={startQuiz}
            style={{ width: "100%" }}
          >
            Start Quiz
          </button>
        </div>

        <p style={{ marginTop: "1rem" }}>
          <Link to="/subjects">← Back to subjects</Link>
        </p>
      </div>
    </div>
  );
}
