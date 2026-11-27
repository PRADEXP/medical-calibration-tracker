import { formatDate } from "../utils/date";

export default function History({ usageHistory, calibrationHistory }) {
  return (
    <div className="page">
      <div className="page-heading"><div><h1>History & reports</h1><p className="muted">Audit trail of recorded usage and completed calibration.</p></div></div>
      <section className="panel">
        <h2>Usage records</h2>
        <div className="table-wrap"><table><thead><tr><th>Date</th><th>Component</th><th>Count</th><th>Record ID</th></tr></thead>
          <tbody>{usageHistory.map((item) => <tr key={item.id}><td>{formatDate(item.usageDate)}</td><td>{item.componentName}</td><td>{item.usageCount}</td><td>{item.id}</td></tr>)}
            {!usageHistory.length && <tr><td colSpan="4" className="empty-state">No usage history.</td></tr>}</tbody>
        </table></div>
      </section>
      <section className="panel">
        <h2>Calibration records</h2>
        <div className="table-wrap"><table><thead><tr><th>Date</th><th>Component</th><th>Previous usage</th><th>Technician</th><th>Result</th></tr></thead>
          <tbody>{calibrationHistory.map((item) => <tr key={item.id}><td>{formatDate(item.calibrationDate)}</td><td>{item.componentName}</td><td>{item.previousUsage}</td><td>{item.technician}</td><td>{item.result}</td></tr>)}
            {!calibrationHistory.length && <tr><td colSpan="5" className="empty-state">No calibration history.</td></tr>}</tbody>
        </table></div>
      </section>
    </div>
  );
}