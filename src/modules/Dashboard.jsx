import { Activity, AlertTriangle, CalendarClock, Monitor } from "lucide-react";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";
import { getCalibrationStatus } from "../services/calibration";
import { formatDate } from "../utils/date";

export default function Dashboard({ devices, components }) {
  const rows = components.map((component) => ({
    ...component,
    ...getCalibrationStatus(component)
  }));
  const due = rows.filter((item) => item.status === "Calibration Required").length;
  const warning = rows.filter((item) => ["Warning", "Critical"].includes(item.status)).length;

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Overview of medical devices and calibration status.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Registered devices" value={devices.length} icon={Monitor} />
        <StatCard label="Components" value={components.length} icon={Activity} />
        <StatCard label="Calibration required" value={due} icon={AlertTriangle} />
        <StatCard label="Approaching limit" value={warning} icon={CalendarClock} />
      </div>

      <section className="panel">
        <div className="section-heading">
          <h2>Components requiring attention</h2>
          <span className="muted">{due + warning} items</span>
        </div>
        {rows.filter((item) => item.status !== "Normal").length === 0 ? (
          <p className="empty-state">All components are currently within their limits.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Component</th><th>Device</th><th>Usage</th><th>Next calibration</th><th>Status</th></tr></thead>
              <tbody>
                {rows.filter((item) => item.status !== "Normal").map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong><small className="table-sub">{item.id}</small></td>
                    <td>{devices.find((d) => d.id === item.deviceId)?.name || "Unknown device"}</td>
                    <td>{item.maximumUsage > 0 ? `${item.currentUsage}/${item.maximumUsage}` : "Not applicable"}</td>
                    <td>{item.nextCalibrationDate ? formatDate(item.nextCalibrationDate) : "—"}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}