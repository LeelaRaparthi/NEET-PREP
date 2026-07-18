import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Landing.css";

const FEATURES = [
  {
    title: "Previous NEET Questions",
    text: "Practice real exam-style questions filtered by year, subject, and chapter.",
  },
  {
    title: "NCERT Line-Based Questions",
    text: "Master important concepts with carefully reviewed NCERT-aligned practice.",
  },
  {
    title: "AI-Powered Practice",
    text: "Generate custom MCQs by topic and difficulty — ready for API integration.",
  },
  {
    title: "Daily Streaks",
    text: "Build consistency with daily challenges and a living streak calendar.",
  },
  {
    title: "Badges and Achievements",
    text: "Unlock milestones as you improve accuracy, streaks, and coverage.",
  },
  {
    title: "Performance Analysis",
    text: "Spot weak topics early and get clear recommendations on what to practice next.",
  },
];

export default function Landing() {
  const { isAuthenticated } = useAuth();
  const startPath = isAuthenticated ? "/subjects" : "/register";
  const quizPath = isAuthenticated ? "/daily-quiz" : "/register";

  return (
    <div className="landing">
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-content animate-fade-up">
          <p className="hero-brand">NEET Master</p>
          <h1>Prepare Smarter. Practice Better. Achieve Your NEET Dream.</h1>
          <p className="hero-lead">
            Chapter-wise practice, previous NEET papers, NCERT mastery, streaks, and
            progress tracking — built for serious aspirants.
          </p>
          <div className="hero-ctas">
            <Link to={startPath} className="btn btn-accent btn-lg">
              Start Practicing
            </Link>
            <Link to={quizPath} className="btn btn-outline btn-lg hero-outline">
              Take a Free Quiz
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="container">
          <h2 className="section-title">Everything you need to prepare</h2>
          <p className="section-sub">
            One focused platform for Physics, Chemistry, and Biology practice.
          </p>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <article
                key={f.title}
                className="feature-card animate-fade-up"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <span className="feature-index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="subjects-teaser">
        <div className="container">
          <h2 className="section-title">Subjects</h2>
          <div className="teaser-grid">
            <Link to="/subjects" className="teaser-card biology">
              <h3>Biology</h3>
              <p>Class 11 & 12 · High weightage for NEET</p>
            </Link>
            <Link to="/subjects" className="teaser-card chemistry">
              <h3>Chemistry</h3>
              <p>Physical · Organic · Inorganic</p>
            </Link>
            <Link to="/subjects" className="teaser-card physics">
              <h3>Physics</h3>
              <p>Class 11 & 12 · Concept + numerical</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
