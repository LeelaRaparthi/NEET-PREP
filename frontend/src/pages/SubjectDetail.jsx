import { Link, useParams } from "react-router-dom";
import { getSubject } from "../data/subjects";
import { QUESTIONS_PER_TOPIC } from "../data/questions";

export default function SubjectDetail() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);

  if (!subject) {
    return (
      <div className="page">
        <div className="container">
          <h1>Subject not found</h1>
          <Link to="/subjects">Back to subjects</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <nav className="breadcrumb">
          <Link to="/subjects">Subjects</Link>
          <span className="sep">/</span>
          <span>{subject.name}</span>
        </nav>
        <h1 className="page-title">{subject.name}</h1>
        <p className="page-subtitle">{subject.description}</p>

        {subject.classes.map((cls) => (
          <section key={cls.id} style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem" }}>{cls.name}</h2>
            <div className="grid-2">
              {cls.chapters.map((ch) => (
                <Link
                  key={ch.id}
                  to={`/subjects/${subjectId}/${cls.id}/${ch.id}`}
                  className="card card-clickable"
                >
                  <h3 style={{ fontSize: "1.05rem", marginBottom: "0.35rem" }}>{ch.name}</h3>
                  <p style={{ color: "var(--color-ink-muted)", fontSize: "0.9rem" }}>
                    {ch.topics.length} topics · {ch.topics.length * QUESTIONS_PER_TOPIC} questions
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
