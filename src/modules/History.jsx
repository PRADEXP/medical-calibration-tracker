
import { useState } from "react";
import { formatDate } from "../utils/date";

const PAGE_SIZE = 20;

function PaginatedTable({ title, records, columns, emptyMessage }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(records.length / PAGE_SIZE);

  // Keep the current page valid when records are removed.
  const safePage = Math.min(currentPage, Math.max(totalPages, 1));

  // Get only 20 records for the current page.
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visibleRecords = records.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  return (
    <section className="panel">
      <h2>{title}</h2>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.label}>{column.label}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {visibleRecords.map((record) => (
              <tr key={record.id}>
                {columns.map((column) => (
                  <td key={column.label}>
                    {column.render(record)}
                  </td>
                ))}
              </tr>
            ))}

            {records.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="empty-state">
                  {emptyMessage}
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
            {Math.min(startIndex + PAGE_SIZE, records.length)}
            {" "}of {records.length} records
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
  );
}

export default function History({ usageHistory, calibrationHistory }) {
  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>History & reports</h1>
          <p className="muted">
            Audit trail of recorded usage and completed calibration.
          </p>
        </div>
      </div>

      {/* Usage history */}
      <PaginatedTable
        title="Usage records"
        records={usageHistory}
        emptyMessage="No usage history."
        columns={[
          {
            label: "Date",
            render: (item) => formatDate(item.usageDate),
          },
          {
            label: "Component",
            render: (item) => item.componentName,
          },
          {
            label: "Count",
            render: (item) => item.usageCount,
          },
          {
            label: "Record ID",
            render: (item) => item.id,
          },
        ]}
      />

      {/* Calibration history */}
      <PaginatedTable
        title="Calibration records"
        records={calibrationHistory}
        emptyMessage="No calibration history."
        columns={[
          {
            label: "Date",
            render: (item) => formatDate(item.calibrationDate),
          },
          {
            label: "Component",
            render: (item) => item.componentName,
          },
          {
            label: "Previous usage",
            render: (item) => item.previousUsage,
          },
          {
            label: "Technician",
            render: (item) => item.technician,
          },
          {
            label: "Result",
            render: (item) => item.result,
          },
        ]}
      />
    </div>
  );
}
