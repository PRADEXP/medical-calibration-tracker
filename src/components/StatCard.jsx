export default function StatCard({ label, value, detail, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span className="muted">{label}</span>
        {Icon && <Icon size={19} />}
      </div>
      <strong>{value}</strong>
      {detail && <small className="muted">{detail}</small>}
    </article>
  );
}