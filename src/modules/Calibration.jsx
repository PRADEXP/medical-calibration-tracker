import { useState } from "react";
import { createId } from "../utils/id";
import { todayString, formatDate } from "../utils/date";
import { getCalibrationStatus } from "../services/calibration";

export default function Calibration({ components, setComponents, calibrationHistory, setCalibrationHistory }) {
  const [selectedId, setSelectedId] = useState("");
  const [technician, setTechnician] = useState("");
  const [result, setResult] = useState("Passed");
  const [remarks, setRemarks] = useState("");

  function completeCalibration(event) {
    event.preventDefault();
    const component = components.find((item) => item.id === selectedId);
    if (!component) return;
    if (!technician.trim()) return alert("Enter the technician name.");

    const calibrationDate = todayString();

    // Always retain the calibration attempt in the audit history.
    setCalibrationHistory([{
      id: createId("CAL"),
      componentId: component.id,
      componentName: component.name,
      calibrationDate,
      previousUsage: component.currentUsage,
      technician,
      result,
      remarks
    }, ...calibrationHistory]);

    // Only a passed calibration starts a fresh calibration cycle.
    // Failed or pending results must not reset usage or extend calibration validity.
    if (result === "Passed") {
      const updated = {
        ...component,
        currentUsage: 0,
        lastCalibrationDate: calibrationDate
      };
      setComponents(components.map((item) => item.id === selectedId ? updated : item));
    }

    setSelectedId("");
    setTechnician("");
    setResult("Passed");
    setRemarks("");
    alert(result === "Passed"
      ? "Calibration record saved and usage counter reset."
      : "Calibration attempt saved. The component remains due for calibration.");
  }

  return (
    <div className="page">
      <div className="page-heading"><div><h1>Calibration</h1><p className="muted">Record a completed calibration and start a new cycle.</p></div></div>
      <section className="panel">
        <h2>Complete calibration</h2>
        <form className="form-grid" onSubmit={completeCalibration}>
          <label>Component *
            <select value={selectedId} onChange={(event) => setSelectedId(event.target.value)} required>
              <option value="">Select component</option>
              {components.map((item) => <option key={item.id} value={item.id}>{item.name} — {getCalibrationStatus(item).status}</option>)}
            </select>
          </label>
          <label>Calibration date<input type="date" value={todayString()} readOnly /></label>
          <label>Technician name *<input value={technician} onChange={(event) => setTechnician(event.target.value)} required /></label>
          <label>Calibration result<select value={result} onChange={(event) => setResult(event.target.value)}><option>Passed</option><option>Failed</option><option>Pending review</option></select></label>
          <label className="full-width">Remarks<textarea rows="2" value={remarks} onChange={(event) => setRemarks(event.target.value)} /></label>
          <div className="form-actions"><button className="primary-button" disabled={!components.length}>Save calibration</button></div>
        </form>
        <p className="muted small-note">Prototype behavior: usage is reset to zero and the calibration date is updated when the record is saved. In a production system, failed calibration must not make the component available.</p>
      </section>

      <section className="panel">
        <h2>Calibration history</h2>
        <div className="table-wrap"><table>
          <thead><tr><th>Date</th><th>Component</th><th>Previous usage</th><th>Technician</th><th>Result</th><th>Remarks</th></tr></thead>
          <tbody>{calibrationHistory.map((item) => <tr key={item.id}><td>{formatDate(item.calibrationDate)}</td><td>{item.componentName}</td><td>{item.previousUsage}</td><td>{item.technician}</td><td>{item.result}</td><td>{item.remarks || "—"}</td></tr>)}
            {calibrationHistory.length === 0 && <tr><td colSpan="6" className="empty-state">No calibration records yet.</td></tr>}
          </tbody>
        </table></div>
      </section>
    </div>
  );
}