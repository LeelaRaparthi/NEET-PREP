import { Link } from "react-router-dom";
import { subjects, getSyllabusStats } from "../data/subjects";
import { getBankStats } from "../data/questions";
import "./Subjects.css";

export default function Subjects() {
  const syllabus = getSyllabusStats();
  const bank = getBankStats();

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Subjects</h1>
        <p className="page-subtitle">
          Full NCERT Class 11 & 12 — {syllabus.chapters} lessons · {syllabus.topics}{" "}
          topics · {bank.perTopic} mastery questions per topic · {bank.total.toLocaleString()} total
        </p>
        <div className="subjects-page-grid">
          {subjects.map((s) => {
            const chapterCount = s.classes.reduce((n, c) => n + c.chapters.length, 0);
            const topicCount = s.classes.reduce(
              (n, c) => n + c.chapters.reduce((m, ch) => m + ch.topics.length, 0),
              0
            );
            return (
              <Link
                key={s.id}
                to={`/subjects/${s.id}`}
                className={`subject-hero-card ${s.color} card-clickable`}
              >
                <h2>{s.name}</h2>
                <p>{s.description}</p>
                <p style={{ opacity: 0.9, fontSize: "0.9rem", marginBottom: "1rem" }}>
                  {chapterCount} lessons · {topicCount} topics · {bank.perTopic} Qs each
                </p>
                <span className="subject-cta">Browse chapters →</span>
              </Link>
            );
          })}
        </div>

        <div className="quick-links">
          <h2>Quick practice</h2>
          <div className="quick-grid">
            <Link to="/previous-neet" className="card card-clickable">
              <h3>Previous NEET Questions</h3>
              <p>Filter by year, subject, and difficulty — also merged into normal quizzes.</p>
            </Link>
            <Link to="/ncert" className="card card-clickable">
              <h3>NCERT Line Master</h3>
              <p>Practice important concept-based questions.</p>
            </Link>
            <Link to="/ai-generator" className="card card-clickable">
              <h3>AI Question Generator</h3>
              <p>Configure topic filters — sample questions for now.</p>
            </Link>
            <Link to="/quiz-setup" className="card card-clickable">
              <h3>Custom Quiz</h3>
              <p>Mixed Easy/Medium/Hard + previous NEET in one quiz.</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
