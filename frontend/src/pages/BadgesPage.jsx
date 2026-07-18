import { BADGES } from "../data/badges";
import { useProgress } from "../context/ProgressContext";
import BadgeCard from "../components/common/BadgeCard";
import "./Badges.css";

export default function BadgesPage() {
  const { progress } = useProgress();

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Badges & Achievements</h1>
        <p className="page-subtitle">
          {Object.keys(progress.earnedBadges).length} of {BADGES.length} unlocked
        </p>
        <div className="badges-grid">
          {BADGES.map((badge) => {
            const unlockedAt = progress.earnedBadges[badge.id];
            return (
              <BadgeCard
                key={badge.id}
                badge={badge}
                unlocked={!!unlockedAt}
                unlockedAt={unlockedAt}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
