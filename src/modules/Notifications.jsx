import { Bell, AlertTriangle } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import { getCalibrationStatus } from "../services/calibration";
import { formatDate } from "../utils/date";

export default function Notifications({ components, devices }) {
  const alerts = components.map((component) => ({
    ...component,
    ...getCalibrationStatus(component),
    deviceName: devices.find((device) => device.id === component.deviceId)?.name || "Unknown device"
  })).filter((item) => item.status !== "Normal");

  return (
    <div className="page">
      <div className="page-heading"><div><h1>Notifications</h1><p className="muted">Components approaching or exceeding calibration limits.</p></div></div>
      <section className="panel">
        {alerts.length === 0 ? <p className="empty-state">No active notifications.</p> : alerts.map((item) => (
          <article className="notification-row" key={item.id}>
            <div className="notification-icon"><AlertTriangle size={19} /></div>
            <div className="notification-content">
              <strong>{item.name}</strong>
              <p className="muted">{item.deviceName}</p>
              <small>{item.usageDue ? "Maximum usage reached. Calibration is required." :
                item.timeDue ? "Calibration date has passed." :
                item.usagePercent >= 90 ? `Usage has reached ${Math.round(item.usagePercent)}%.` :
                item.daysRemaining !== null ? `Calibration due in ${item.daysRemaining} days.` :
                `Usage has reached ${Math.round(item.usagePercent)}%.`}</small>
              {item.nextCalibrationDate && <small className="muted">Due date: {formatDate(item.nextCalibrationDate)}</small>}
            </div>
            <StatusBadge status={item.status} />
          </article>
        ))}
      </section>
      <p className="muted small-note"><Bell size={14} /> These are in-app alerts. This prototype does not send email or SMS.</p>
    </div>
  );
}