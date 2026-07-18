import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useProgress } from "../context/ProgressContext";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { progress, overallAccuracy } = useProgress();
  const [name, setName] = useState(user?.name || "");
  const [saved, setSaved] = useState(false);

  const save = (e) => {
    e.preventDefault();
    updateProfile({ name: name.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 560 }}>
        <h1 className="page-title">Profile</h1>
        <p className="page-subtitle">Manage your account details.</p>

        <form className="card" onSubmit={save} style={{ marginBottom: "1.5rem" }}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={user?.email || ""} disabled />
            <p className="form-hint">Email changes will be supported with the backend.</p>
          </div>
          <div className="form-group">
            <label>Role</label>
            <input value={user?.role || "STUDENT"} disabled />
          </div>
          {saved && <p style={{ color: "var(--color-success)", marginBottom: "0.75rem" }}>Saved!</p>}
          <button type="submit" className="btn btn-primary">
            Save changes
          </button>
        </form>

        <div className="card">
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>Quick stats</h2>
          <p>Points: {progress.points}</p>
          <p>Streak: {progress.currentStreak} days</p>
          <p>Accuracy: {overallAccuracy}%</p>
          <p>Quizzes: {progress.quizzesCompleted}</p>
          <div style={{ marginTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <Link to="/badges" className="btn btn-ghost btn-sm">
              Badges
            </Link>
            <Link to="/history" className="btn btn-ghost btn-sm">
              History
            </Link>
            <Link to="/streak" className="btn btn-ghost btn-sm">
              Streak
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
