
import { useState } from "react";
import { Plus } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import { getCalibrationStatus } from "../services/calibration";
import { createId } from "../utils/id";
import { todayString, formatDate } from "../utils/date";

const PAGE_SIZE = 20;

export default function UsageTracking({
  components,
  setComponents,
  usageHistory,
  setUsageHistory
}) {
  const [selectedId, setSelectedId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const selected = components.find((item) => item.id === selectedId);
  const selectedStatus = selected
    ? getCalibrationStatus(selected)
    : null;

  // Pagination calculations
  const totalPages = Math.ceil(usageHistory.length / PAGE_SIZE);
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));

  const startIndex = (safePage - 1) * PAGE_SIZE;

  const visibleRecords = usageHistory.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  function recordUsage() {
    if (!selected) return;

    if (selectedStatus.status === "Calibration Required") {
      alert("Usage cannot be recorded: this component requires calibration.");
      return;
    }

    const updated = {
      ...selected,
      currentUsage: Number(selected.currentUsage) + 1
    };

    setComponents(
      components.map((item) =>
        item.id === selected.id ? updated : item
      )
    );

    setUsageHistory([
      {
        id: createId("USE"),
        componentId: selected.id,
        componentName: selected.name,
        usageCount: 1,
        usageDate: todayString(),
        recordedAt: new Date().toISOString()
      },
      ...usageHistory
    ]);

    // Return to page 1 because the newest record is inserted first.
    setCurrentPage(1);
  }

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Usage tracking</h1>
          <p className="muted">
            Record each component use and monitor its limit.
          </p>
        </div>
      </div>

      {/* Record component usage */}
      <section className="panel usage-panel">
        <h2>Record component usage</h2>

        <label className="field-label">
          Select component

          <select
            value={selectedId}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            <option value="">Choose a component</option>

            {components.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.id})
              </option>
            ))}
          </select>
        </label>

        {selected && (
          <>
            <div className="usage-summary">
              <div>
                <span className="muted">Current usage</span>
                <strong>
                  {selected.currentUsage}
                  {selected.maximumUsage > 0
                    ? ` / ${selected.maximumUsage}`
                    : " uses"}
                </strong>
              </div>

              <div>
                <span className="muted">Status</span>
                <StatusBadge status={selectedStatus.status} />
              </div>
            </div>

            {selected.maximumUsage > 0 && (
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.min(
                      selectedStatus.usagePercent || 0,
                      100
                    )}%`
                  }}
                />
              </div>
            )}

            <button
              className="primary-button"
              onClick={recordUsage}
              disabled={
                selectedStatus.status === "Calibration Required"
              }
            >
              <Plus size={17} />
              Record one use
            </button>

            {selectedStatus.status === "Calibration Required" && (
              <p className="danger-text">
                This component is locked until recalibration is recorded.
              </p>
            )}
          </>
        )}
      </section>

      {/* Usage history with pagination */}
      <section className="panel">
        <h2>Usage history</h2>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Component</th>
                <th>Usage recorded</th>
                <th>Record ID</th>
              </tr>
            </thead>

            <tbody>
              {visibleRecords.map((item) => (
                <tr key={item.id}>
                  <td>{formatDate(item.usageDate)}</td>
                  <td>{item.componentName}</td>
                  <td>{item.usageCount}</td>
                  <td>{item.id}</td>
                </tr>
              ))}

              {usageHistory.length === 0 && (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No usage records yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="pagination">
            <span className="muted">
              Showing {startIndex + 1}–
              {Math.min(startIndex + PAGE_SIZE, usageHistory.length)}
              {" "}of {usageHistory.length} records
            </span>

            <div className="pagination-buttons">
              <button
                className="btn btn-secondary"
                disabled={safePage === 1}
                onClick={() => setCurrentPage(safePage - 1)}
              >
                Previous
              </button>

              <span>
                Page {safePage} of {totalPages}
              </span>

              <button
                className="btn btn-secondary"
                disabled={safePage === totalPages}
                onClick={() => setCurrentPage(safePage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
