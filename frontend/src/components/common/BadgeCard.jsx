export default function BadgeCard({ badge, unlocked, unlockedAt, animate }) {
  return (
    <div
      className={`badge-card ${unlocked ? "unlocked" : "locked"} ${animate ? "animate-badge" : ""}`}
    >
      <div className="badge-icon" aria-hidden="true">
        {unlocked ? badge.icon : "🔒"}
      </div>
      <h3>{badge.name}</h3>
      <p>{badge.description}</p>
      <p className="badge-req">{badge.requirement}</p>
      {unlocked && unlockedAt && (
        <p className="badge-date">
          Unlocked {new Date(unlockedAt).toLocaleDateString("en-IN")}
        </p>
      )}
      {!unlocked && <span className="badge-lock-tag">Locked</span>}
    </div>
  );
}
