// Reusable status label used in component and dashboard tables.
export default function StatusBadge({ status }) {
  const className = status.toLowerCase().replaceAll(" ", "-");
  return <span className={`status-badge ${className}`}>{status}</span>;
}