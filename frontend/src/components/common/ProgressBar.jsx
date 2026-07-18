export default function ProgressBar({ value, max = 100, variant = "", label }) {
  const pct = Math.min(100, Math.max(0, max === 0 ? 0 : (value / max) * 100));
  return (
    <div className="progress-bar-wrap">
      {label && (
        <div className="progress-label-row">
          <span>{label}</span>
          <span>{Math.round(pct)}%</span>
        </div>
      )}
      <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className={`progress-fill ${variant}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
