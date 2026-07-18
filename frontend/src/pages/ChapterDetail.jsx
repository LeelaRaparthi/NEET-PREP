import { Link, useParams } from "react-router-dom";
import { getSubject, getClass, getChapter } from "../data/subjects";
import { filterQuestions, QUESTIONS_PER_TOPIC } from "../data/questions";

export default function ChapterDetail() {
  const { subjectId, classId, chapterId } = useParams();
  const subject = getSubject(subjectId);
  const cls = getClass(subjectId, classId);
  const chapter = getChapter(subjectId, classId, chapterId);

  if (!subject || !cls || !chapter) {
    return (
      <div className="page">
        <div className="container">
          <h1>Chapter not found</h1>
          <Link to="/subjects">Back</Link>
        </div>
      </div>
    );
  }

  const available = filterQuestions({ subjectId, classId, chapterId }).length;

  return (
    <div className="page">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/subjects">Subjects</Link>
          <span className="sep">/</span>
          <Link to={`/subjects/${subjectId}`}>{subject.name}</Link>
          <span className="sep">/</span>
          <span>{chapter.name}</span>
        </nav>
        <h1 className="page-title">{chapter.name}</h1>
        <p className="page-subtitle">
          {cls.name} lesson · {chapter.topics.length} topics · {available} questions (
          {QUESTIONS_PER_TOPIC} mastery drills per topic)
        </p>

        <h2 style={{ fontSize: "1.15rem", marginBottom: "0.85rem" }}>Topics</h2>
        <div className="grid-2" style={{ marginBottom: "1.75rem" }}>
          {chapter.topics.map((topic) => {
            const count = filterQuestions({
              subjectId,
              classId,
              chapterId,
              topicId: topic.id,
            }).length;
            return (
              <Link
                key={topic.id}
                to={`/quiz-setup?subject=${subjectId}&class=${classId}&chapter=${chapterId}&topic=${topic.id}`}
                className="card card-clickable"
              >
                <h3 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>{topic.name}</h3>
                <p style={{ color: "var(--color-ink-muted)", fontSize: "0.9rem" }}>
                  {count} questions · Practice
                </p>
              </Link>
            );
          })}
        </div>

        <Link
          to={`/quiz-setup?subject=${subjectId}&class=${classId}&chapter=${chapterId}`}
          className="btn btn-primary"
        >
          Practice whole lesson
        </Link>
      </div>
    </div>
  );
}
