import './statcard.css';

/**
 * StatCard
 * Props: label, value, icon (lucide component), trend ('up' | 'down' | undefined), trendLabel
 */
function StatCard({ label, value, icon: Icon, trend, trendLabel }) {
  return (
    <div className="stat-card">
      <div className="stat-card__top">
        <span className="stat-card__label">{label}</span>
        {Icon && <Icon size={16} strokeWidth={1.75} className="stat-card__icon" />}
      </div>
      <div className="stat-card__value">{value}</div>
      {trendLabel && (
        <div className={`stat-card__trend stat-card__trend--${trend}`}>{trendLabel}</div>
      )}
    </div>
  );
}

export default StatCard;
