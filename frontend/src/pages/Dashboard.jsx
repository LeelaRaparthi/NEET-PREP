import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import StatCard from "../components/common/StatCard";
import ProgressBar from "../components/common/ProgressBar";
import { subjects } from "../data/subjects";
import { BADGES } from "../data/badges";
import "./Dashboard.css";

function subjectAccuracy(stats) {
  if (!stats || stats.attempted === 0) return 0;
  return Math.round((stats.correct / stats.attempted) * 100);
}

function chapterCompletion(subjectId, topicStats) {
  const subject = subjects.find((s) => s.id === subjectId);
  if (!subject) return 0;
  let chapters = 0;
  let touched = 0;
  for (const cls of subject.classes) {
    for (const ch of cls.chapters) {
      chapters += 1;
      const has = Object.values(topicStats).some(
        (t) => t.subjectId === subjectId && t.chapterId === ch.id && t.attempted > 0
      );
      if (has) touched += 1;
    }
  }
  return chapters === 0 ? 0 : Math.round((touched / chapters) * 100);
}

export default function Dashboard() {
  const { user } = useAuth();
  const { progress, overallAccuracy, weakTopics, isDailyCompletedToday } = useProgress();
  const earnedCount = Object.keys(progress.earnedBadges).length;
  const recent = progress.quizHistory.slice(0, 3);
  const earnedBadges = BADGES.filter((b) => progress.earnedBadges[b.id]).slice(0, 6);

  return (
    <div className="page dashboard">
      <div className="container">
        <header className="dash-header animate-fade-up">
          <div>
            <h1 className="page-title">Welcome, {user?.name?.split(" ")[0]}</h1>
            <p className="page-subtitle">Here is your preparation snapshot for today.</p>
          </div>
          <div className="dash-header-actions">
            <Link
              to="/daily-quiz"
              className={`btn ${isDailyCompletedToday ? "btn-ghost" : "btn-accent"}`}
            >
              {isDailyCompletedToday ? "Daily quiz done" : "Today's Challenge"}
            </Link>
            <Link to="/quiz-setup" className="btn btn-primary">
              Start a Quiz
            </Link>
          </div>
        </header>

        <div className="stats-row animate-fade-up">
          <StatCard
            label="Current Streak"
            value={`${progress.currentStreak} Days`}
            hint="Complete a quiz daily to keep it"
            accent="streak"
          />
          <StatCard label="Longest Streak" value={`${progress.longestStreak} Days`} />
          <StatCard
            label="Questions Solved"
            value={progress.questionsSolved.toLocaleString("en-IN")}
          />
          <StatCard label="Quizzes Completed" value={progress.quizzesCompleted} />
          <StatCard label="Accuracy" value={`${overallAccuracy}%`} />
          <StatCard
            label="Points"
            value={progress.points.toLocaleString("en-IN")}
            accent="points"
          />
          <StatCard label="Badges" value={earnedCount} />
        </div>

        <section className="dash-section">
          <h2>Subject progress</h2>
          <div className="subject-progress-grid">
            {subjects.map((s) => {
              const st = progress.subjectStats[s.id] || { attempted: 0, correct: 0 };
              const acc = subjectAccuracy(st);
              const completion = chapterCompletion(s.id, progress.topicStats);
              return (
                <Link
                  key={s.id}
                  to={`/subjects/${s.id}`}
                  className={`card card-clickable subject-progress-card ${s.color}`}
                >
                  <h3>{s.name}</h3>
                  <p>Questions solved: {st.attempted}</p>
                  <p>Accuracy: {acc}%</p>
                  <ProgressBar value={completion} variant={s.color} label="Chapter coverage" />
                </Link>
              );
            })}
          </div>
        </section>

        <div className="dash-split">
          <section className="dash-section">
            <div className="section-head">
              <h2>Weak topics</h2>
              <Link to="/performance">View analysis</Link>
            </div>
            {weakTopics.length === 0 ? (
              <p className="muted">Take a few quizzes — weak topics will appear here.</p>
            ) : (
              <ul className="weak-list">
                {weakTopics.map((t) => {
                  const subject = subjects.find((s) => s.id === t.subjectId);
                  let chapterName = t.chapterId;
                  let topicName = t.topicId;
                  if (subject) {
                    for (const cls of subject.classes) {
                      const ch = cls.chapters.find((c) => c.id === t.chapterId);
                      if (ch) {
                        chapterName = ch.name;
                        const topic = ch.topics.find((tp) => tp.id === t.topicId);
                        if (topic) topicName = topic.name;
                      }
                    }
                  }
                  return (
                    <li key={`${t.chapterId}-${t.topicId}`}>
                      <div>
                        <strong>{topicName}</strong>
                        <span className="muted"> · {chapterName}</span>
                      </div>
                      <span className="weak-acc">{t.accuracy}%</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section className="dash-section">
            <div className="section-head">
              <h2>Recent quizzes</h2>
              <Link to="/history">Full history</Link>
            </div>
            {recent.length === 0 ? (
              <p className="muted">No quizzes yet. Start with Today&apos;s Challenge!</p>
            ) : (
              <ul className="recent-list">
                {recent.map((q) => (
                  <li key={q.id}>
                    <Link to={`/result/${q.id}`}>
                      <strong>{q.name}</strong>
                      <span>
                        {q.score}/{q.total} · {Math.round(q.accuracy)}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <section className="dash-section">
          <div className="section-head">
            <h2>Earned badges</h2>
            <Link to="/badges">All badges</Link>
          </div>
          {earnedBadges.length === 0 ? (
            <p className="muted">Complete your first quiz to unlock First Step.</p>
          ) : (
            <div className="mini-badges">
              {earnedBadges.map((b) => (
                <div key={b.id} className="mini-badge animate-badge">
                  <span aria-hidden="true">{b.icon}</span>
                  <span>{b.name}</span>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dash-section recommend-box">
          <h2>Recommended next</h2>
          {weakTopics[0] ? (
            <p>
              You should practice <strong>{weakTopics[0].topicId.replace(/-/g, " ")}</strong>{" "}
              because your accuracy is {weakTopics[0].accuracy}%.
            </p>
          ) : (
            <p>Try the Daily Challenge to build your streak and earn bonus points.</p>
          )}
          <div className="recommend-actions">
            <Link to="/daily-quiz" className="btn btn-accent btn-sm">
              Daily Challenge
            </Link>
            <Link to="/previous-neet" className="btn btn-ghost btn-sm">
              Previous NEET
            </Link>
            <Link to="/ncert" className="btn btn-ghost btn-sm">
              NCERT Line Master
            </Link>
            <Link to="/streak" className="btn btn-ghost btn-sm">
              Streak Calendar
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
