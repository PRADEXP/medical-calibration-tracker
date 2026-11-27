import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import Modal from "../components/Modal";
import StatusBadge from "../components/StatusBadge";
import { createId } from "../utils/id";
import { todayString, formatDate } from "../utils/date";
import { getCalibrationStatus, validateCalibrationConfig } from "../services/calibration";

const blank = {
  deviceId: "", name: "", calibrationMode: "combined",
  maximumUsage: 100, currentUsage: 0, calibrationIntervalDays: 60,
  warningUsagePercent: 80, criticalUsagePercent: 90,
  lastCalibrationDate: todayString(), notes: ""
};

export default function Components({ devices, components, setComponents }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(blank);

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function save(event) {
    event.preventDefault();
    if (!form.deviceId) return alert("Select a device.");
    const error = validateCalibrationConfig(form);
    if (error) return alert(error);

    const component = {
      ...form,
      id: createId("CMP"),
      maximumUsage: Number(form.maximumUsage),
      currentUsage: Number(form.currentUsage),
      calibrationIntervalDays: Number(form.calibrationIntervalDays),
      warningUsagePercent: Number(form.warningUsagePercent),
      criticalUsagePercent: Number(form.criticalUsagePercent)
    };
    setComponents([...components, component]);
    setForm({ ...blank, deviceId: devices[0]?.id || "" });
    setShowForm(false);
  }

  function remove(component) {
    if (window.confirm(`Delete ${component.name} and its component record?`)) {
      setComponents(components.filter((item) => item.id !== component.id));
    }
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div><h1>Components</h1><p className="muted">Set calibration rules for each device component.</p></div>
        <button className="primary-button" onClick={() => { setForm({ ...blank, deviceId: devices[0]?.id || "" }); setShowForm(true); }} disabled={!devices.length}><Plus size={17} /> Add component</button>
      </div>
      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Component</th><th>Device</th><th>Rule</th><th>Usage</th><th>Next due</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {components.map((component) => {
                const result = getCalibrationStatus(component);
                const device = devices.find((item) => item.id === component.deviceId);
                return <tr key={component.id}>
                  <td><strong>{component.name}</strong><small className="table-sub">{component.id}</small></td>
                  <td>{device?.name || "Unknown"}</td>
                  <td>{component.calibrationMode} {component.calibrationMode !== "time" ? `(${component.maximumUsage} uses)` : ""}{component.calibrationMode !== "usage" ? ` / ${component.calibrationIntervalDays} days` : ""}</td>
                  <td>{component.maximumUsage > 0 ? `${component.currentUsage}/${component.maximumUsage}` : "—"}</td>
                  <td>{result.nextCalibrationDate ? formatDate(result.nextCalibrationDate) : "—"}</td>
                  <td><StatusBadge status={result.status} /></td>
                  <td><button className="icon-button danger-text" onClick={() => remove(component)} title="Delete component"><Trash2 size={17} /></button></td>
                </tr>;
              })}
              {components.length === 0 && <tr><td colSpan="7" className="empty-state">No components added yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showForm && <Modal title="Add component" onClose={() => setShowForm(false)}>
        <form className="form-grid" onSubmit={save}>
          <label>Device *
            <select name="deviceId" value={form.deviceId} onChange={update} required>
              <option value="">Select device</option>
              {devices.map((device) => <option key={device.id} value={device.id}>{device.name}</option>)}
            </select>
          </label>
          <label>Component name *<input name="name" value={form.name} onChange={update} required /></label>
          <label>Calibration mode
            <select name="calibrationMode" value={form.calibrationMode} onChange={update}>
              <option value="usage">Usage-based</option><option value="time">Time-based</option><option value="combined">Usage + time</option>
            </select>
          </label>
          {(form.calibrationMode === "usage" || form.calibrationMode === "combined") && <>
            <label>Maximum usage<input type="number" min="1" name="maximumUsage" value={form.maximumUsage} onChange={update} required /></label>
            <label>Warning threshold (%)<input type="number" min="1" max="99" name="warningUsagePercent" value={form.warningUsagePercent} onChange={update} /></label>
            <label>Critical threshold (%)<input type="number" min="1" max="100" name="criticalUsagePercent" value={form.criticalUsagePercent} onChange={update} /></label>
          </>}
          {(form.calibrationMode === "time" || form.calibrationMode === "combined") && <>
            <label>Calibration interval (days)<input type="number" min="1" name="calibrationIntervalDays" value={form.calibrationIntervalDays} onChange={update} required /></label>
            <label>Last calibration date<input type="date" name="lastCalibrationDate" value={form.lastCalibrationDate} onChange={update} required /></label>
          </>}
          <label className="full-width">Notes<textarea name="notes" value={form.notes} onChange={update} rows="2" /></label>
          <div className="form-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button">Save component</button></div>
        </form>
      </Modal>}
    </div>
  );
}